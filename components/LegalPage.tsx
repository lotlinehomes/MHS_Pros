import type { ReactNode } from "react";
import { MobileCtaBar, SiteFooter, SiteHeader } from "@/components/sections";
import { Section, StarRule } from "@/components/ui";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-bold focus:text-navy-900"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Section>
          <h1 className="font-display text-4xl font-black tracking-tight text-navy-900 sm:text-5xl">{title}</h1>
          <StarRule className="mt-4 justify-start" />
          <div className="mt-8 max-w-3xl space-y-4 text-base leading-relaxed text-ink">{children}</div>
        </Section>
      </main>
      <SiteFooter />
      <MobileCtaBar quoteHref="/#quote" />
    </>
  );
}

export const legalLinkClass = "font-bold text-navy-900 underline decoration-brick decoration-2 underline-offset-4";
export const legalHeadingClass = "pt-4 font-display text-2xl font-extrabold text-navy-900";
