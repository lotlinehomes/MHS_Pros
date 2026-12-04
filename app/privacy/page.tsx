import type { Metadata } from "next";
import { business, quoteForm } from "@/content/site";
import { LegalPage, legalHeadingClass, legalLinkClass } from "@/components/LegalPage";

// General small-business privacy language for the quote form and text-message consent.
// Not attorney-reviewed. Have counsel review it before relying on it.

export const metadata: Metadata = {
  title: "Privacy | Mobile Home Setup Pros",
  description: "How Mobile Home Setup Pros uses the information you submit on the quote form, including text-message consent.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy">
      <p>
        This page describes how {business.name} handles information you submit on the quote form at this website.
      </p>
      <h2 className={legalHeadingClass}>What the form collects</h2>
      <p>The form collects the details you type in:</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Your name, email, and phone number.</li>
        <li>If you are a dealer or developer: your company, the state or states and area you choose, and anything you add for homes per month, home type, or notes.</li>
        <li>If you are a homeowner: the property, home, site, and service details you choose to add, including photos and notes.</li>
        <li>Whether you checked the box to receive text messages.</li>
      </ul>
      <h2 className={legalHeadingClass}>How it is used</h2>
      <p>We use what you submit to respond to your quote request and to follow up about setup.</p>
      <h2 className={legalHeadingClass}>Text messages</h2>
      <p>{quoteForm.smsConsentLabel}</p>
      <p>You can opt out of those texts by replying STOP.</p>
      <h2 className={legalHeadingClass}>Selling information</h2>
      <p>{quoteForm.privacyNote}</p>
      <h2 className={legalHeadingClass}>Contact</h2>
      <p>
        Questions about this page:{" "}
        <a className={legalLinkClass} href={`mailto:${business.email}`}>
          {business.email}
        </a>{" "}
        or{" "}
        <a className={legalLinkClass} href={business.phoneHref}>
          {business.phoneDisplay}
        </a>
        .
      </p>
    </LegalPage>
  );
}
