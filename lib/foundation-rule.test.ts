import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { quoteForm } from "@/content/site";
import { buildLotStackRequest, SERVICE_IDS } from "@/lib/lotstack";
import { emptyQuote, enforceFoundationRule, INQUIRY_DEALER, INQUIRY_HOMEOWNER, normalizeQuote, validateQuote, type QuoteInput } from "@/lib/quote";

function filled(over: Partial<QuoteInput> = {}): QuoteInput {
  return {
    ...emptyQuote,
    name: "Dana Homeowner",
    phone: "5555550100",
    email: "dana@example.com",
    customerType: "Homeowner",
    city: "Anytown",
    state: "NC",
    zip: "27514",
    homeType: "Double wide",
    homeCount: "1",
    homeStatus: "Being delivered",
    needHome: "No",
    pad: "No",
    drywall: "no",
    foundation: "dirt_pad_abs",
    concreteReason: null,
    countyRequiresConcrete: false,
    skirting: "None",
    timeframe: "Within 30 days",
    installation: true,
    ...over,
  };
}

describe("drywall foundation rule", () => {
  it("keeps the standard dirt pad when the home is not drywall", () => {
    const q = enforceFoundationRule(filled({ drywall: "no" }));
    assert.equal(q.foundation, "dirt_pad_abs");
    assert.equal(q.concreteReason, null);
    assert.deepEqual(validateQuote(q), {});
    const payload = buildLotStackRequest(q);
    assert.equal(payload.drywall, "no");
    assert.equal(payload.foundation, "dirt_pad_abs");
    assert.equal(payload.concreteReason, null);
    assert.equal(payload.services.includes(SERVICE_IDS.concreteFooters), false);
    assert.equal(payload.services.includes(SERVICE_IDS.setupDouble), true);
    assert.match(payload.message, /Drywall: No/);
    assert.match(payload.message, /Foundation: Dirt pad with ABS pad footers/);
    assert.doesNotMatch(payload.message, /dirt_pad_abs|county_lender|\$/);
  });

  it("forces concrete footers when the home has drywall, even if the client asked for the dirt pad", () => {
    const raw = filled({ drywall: "yes", foundation: "dirt_pad_abs", concreteReason: null });
    assert.ok(validateQuote(raw).foundation);
    const q = enforceFoundationRule(normalizeQuote(raw));
    assert.equal(q.foundation, "concrete");
    assert.equal(q.concreteReason, "drywall");
    assert.deepEqual(validateQuote(q), {});
    const payload = buildLotStackRequest(q);
    assert.equal(payload.drywall, "yes");
    assert.equal(payload.foundation, "concrete");
    assert.equal(payload.concreteReason, "drywall");
    assert.equal(payload.services.includes(SERVICE_IDS.concreteFooters), true);
    assert.match(payload.message, /Drywall: Yes/);
    assert.match(payload.message, /Foundation: Concrete footers/);
    assert.match(payload.message, /Concrete reason: Required for drywall homes/);
    assert.doesNotMatch(payload.message, /\$\d/);
  });

  it("keeps the dirt pad when drywall is not sure, and says the team will confirm", () => {
    const q = enforceFoundationRule(filled({ drywall: "unsure" }));
    assert.equal(q.foundation, "dirt_pad_abs");
    assert.equal(q.concreteReason, null);
    assert.deepEqual(validateQuote(q), {});
    const payload = buildLotStackRequest(q);
    assert.equal(payload.drywall, "unsure");
    assert.equal(payload.foundation, "dirt_pad_abs");
    assert.equal(payload.concreteReason, null);
    assert.equal(payload.services.includes(SERVICE_IDS.concreteFooters), false);
    assert.match(payload.message, /Drywall: Not sure/);
    assert.match(payload.message, /Foundation: Dirt pad with ABS pad footers/);
    assert.match(payload.message, /We'll confirm, and if it's drywall, concrete footers will be added\./);
  });

  it("selects concrete when the county or lender requires it", () => {
    const q = enforceFoundationRule(filled({ drywall: "no", foundation: "dirt_pad_abs", countyRequiresConcrete: true }));
    assert.equal(q.foundation, "concrete");
    assert.equal(q.concreteReason, "county_lender");
    assert.equal(q.countyRequiresConcrete, true);
    assert.deepEqual(validateQuote(q), {});
    const payload = buildLotStackRequest(q);
    assert.equal(payload.foundation, "concrete");
    assert.equal(payload.concreteReason, "county_lender");
    assert.equal("countyRequiresConcrete" in payload, false);
    assert.equal(payload.services.includes(SERVICE_IDS.concreteFooters), true);
    assert.match(payload.message, /Concrete reason: County or lender requires it/);
  });

  it("records a concrete choice as the customer's preference", () => {
    const q = enforceFoundationRule(filled({ drywall: "no", foundation: "concrete" }));
    assert.equal(q.concreteReason, "customer");
    const payload = buildLotStackRequest(q);
    assert.equal(payload.concreteReason, "customer");
    assert.match(payload.message, /Concrete reason: Customer preference/);
    assert.equal(payload.services.filter((id) => id === SERVICE_IDS.concreteFooters).length, 1);
  });

  it("keeps drywall as the reason when a drywall home also has a county requirement", () => {
    const q = enforceFoundationRule(filled({ drywall: "yes", foundation: "dirt_pad_abs", countyRequiresConcrete: true, concreteReason: "customer" }));
    assert.equal(q.foundation, "concrete");
    assert.equal(q.concreteReason, "drywall");
    assert.equal(q.countyRequiresConcrete, true);
    const payload = buildLotStackRequest(q);
    assert.equal(payload.concreteReason, "drywall");
    assert.match(payload.message, /County or lender also requires concrete footers: Yes/);
  });

  it("still maps a requested pad to the pad item and leaves the dirt pad unpriced", () => {
    const withPad = buildLotStackRequest(enforceFoundationRule(filled({ drywall: "no", pad: "Yes" })));
    assert.equal(withPad.services.includes(SERVICE_IDS.pad), true);
    assert.equal(withPad.services.includes(SERVICE_IDS.concreteFooters), false);
    const noPad = buildLotStackRequest(enforceFoundationRule(filled({ drywall: "no", pad: "No" })));
    assert.equal(noPad.services.includes(SERVICE_IDS.pad), false);
    assert.equal(SERVICE_IDS.concreteFooters, "59e1fbde-0345-4b91-aee3-d4c2557feccc");
    assert.equal(SERVICE_IDS.pad, "85a195dc-623e-4b9f-8def-a7b244569fe6");
  });

  it("accepts a short dealer lead and marks it as a dealer inquiry on the same LotStack payload", () => {
    const q = enforceFoundationRule(
      normalizeQuote({
        inquiryType: "dealer",
        name: "Riley Quinn",
        company: "Piedmont Homes",
        email: "Riley@Piedmont.example",
        phone: "(336) 555-0198",
        serviceStates: ["NC", "SC"],
        area: "Triad",
        homesPerMonth: "8",
        homeType: "Double wide",
        notes: "Overflow in April",
        smsConsent: true,
      }),
    );
    assert.equal(q.inquiryType, INQUIRY_DEALER);
    assert.equal(q.email, "riley@piedmont.example");
    assert.equal(q.serviceStates, "NC,SC");
    assert.deepEqual(validateQuote(q), {});
    const payload = buildLotStackRequest(q);
    assert.equal(payload.inquiryType, "dealer");
    assert.equal(payload.company, "Piedmont Homes");
    assert.equal(payload.state, "NC");
    assert.equal(payload.zip, "");
    assert.equal(payload.city, "Triad");
    assert.equal(payload.source, "mobilehomesetuppros.com");
    assert.equal(payload.website, "");
    assert.deepEqual(payload.services, []);
    assert.equal(payload.drywall, undefined);
    assert.equal(payload.foundation, undefined);
    assert.match(payload.message, /Inquiry: Dealer \/ developer/);
    assert.match(payload.message, /Piedmont Homes/);
    assert.match(payload.message, /North Carolina, South Carolina — Triad/);
    assert.match(payload.message, /Approximate homes per month: 8/);
    assert.match(payload.message, /Home type: Double/);
    assert.match(payload.message, /SMS consent: Yes/);
    assert.match(payload.message, /Overflow in April/);
    assert.doesNotMatch(payload.message, /Parcel ID|Drywall|Concrete reason/);
  });

  it("requires the dealer basics and does not require a parcel, city, or foundation", () => {
    const q = enforceFoundationRule(
      normalizeQuote({
        inquiryType: INQUIRY_DEALER,
        name: "A",
        company: "",
        email: "bad",
        phone: "123",
        serviceStates: [],
        homesPerMonth: "0",
      }),
    );
    const errors = validateQuote(q);
    assert.ok(errors.name);
    assert.ok(errors.company);
    assert.ok(errors.email);
    assert.ok(errors.phone);
    assert.ok(errors.serviceStates);
    assert.ok(errors.homesPerMonth);
    assert.equal(errors.city, undefined);
    assert.equal(errors.zip, undefined);
    assert.equal(errors.parcelId, undefined);
    assert.equal(errors.drywall, undefined);
    assert.equal(errors.foundation, undefined);
    assert.equal(errors.timeframe, undefined);
  });

  it("keeps the homeowner form on the full rules and off the dealer label", () => {
    const q = filled();
    assert.equal(q.inquiryType, INQUIRY_HOMEOWNER);
    assert.deepEqual(validateQuote(q), {});
    const payload = buildLotStackRequest(q);
    assert.equal(payload.inquiryType, "homeowner");
    assert.equal(payload.drywall, "no");
    assert.doesNotMatch(payload.message, /Dealer \/ developer/);
    const missing = validateQuote(filled({ city: "", zip: "" }));
    assert.ok(missing.city);
    assert.ok(missing.zip);
  });

  it("shows no prices on the drywall or foundation copy", () => {
    const copy = JSON.stringify({ drywall: quoteForm.drywall, foundation: quoteForm.foundation });
    assert.doesNotMatch(copy, /\$|price/i);
    assert.match(copy, /Standard, included/);
    assert.match(copy, /Upgrade/);
    assert.deepEqual(
      quoteForm.drywall.choices.map((c) => c.value),
      ["yes", "no", "unsure"],
    );
    assert.deepEqual(
      quoteForm.foundation.choices.map((c) => c.value),
      ["dirt_pad_abs", "concrete"],
    );
  });
});
