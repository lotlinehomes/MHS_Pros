import type { Metadata } from "next";
import Link from "next/link";
import { business, disclosure } from "@/content/site";
import { LegalPage, legalHeadingClass, legalLinkClass } from "@/components/LegalPage";

// General small-business terms for requesting a quote on this site.
// Not attorney-reviewed. Have counsel review them before relying on them.

export const metadata: Metadata = {
  title: "Terms | Mobile Home Setup Pros",
  description: "Terms for requesting a manufactured or mobile home setup quote from Mobile Home Setup Pros.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms">
      <p>This website is how you request a manufactured or mobile home setup quote from {business.name}.</p>
      <h2 className={legalHeadingClass}>Quote requests</h2>
      <p>
        Submitting the form asks us for a quote. It is not itself a contract. We reply within one business day, and the team schedules the work after reviewing the request.
      </p>
      <h2 className={legalHeadingClass}>Who does the work</h2>
      <p>{disclosure}</p>
      <h2 className={legalHeadingClass}>Text messages</h2>
      <p>
        If you check the text-message box on the form, you can opt out by replying STOP.{" "}
        <Link className={legalLinkClass} href="/privacy">
          Privacy
        </Link>{" "}
        describes what the form collects and how it is used. We never sell your info.
      </p>
      <h2 className={legalHeadingClass}>Contact</h2>
      <p>
        Questions:{" "}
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
