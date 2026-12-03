import { business, ctaBands, disclosure, faq, seo, services, serviceArea } from "@/content/site";
import { siteUrl } from "@/lib/site-url";
import { CtaBand } from "@/components/ui";
import { RevealObserver } from "@/components/RevealObserver";
import {
  Faq,
  Gallery,
  Guarantee,
  Hero,
  LogoBar,
  MobileCtaBar,
  ProblemSolution,
  Process,
  QuoteSection,
  ServiceArea,
  Services,
  SiteFooter,
  SiteHeader,
  StatsBand,
  TestimonialsFeatured,
  TestimonialsWall,
} from "@/components/sections";

function jsonLd() {
  const url = siteUrl();
  const a = business.address;
  // NOTE: No aggregateRating/review markup on purpose — only add it once ratings are real
  // and shown on the page, or Google may penalize it.
  // Compliance: MHSP is described as the marketing / quoting / customer-support business (generic
  // LocalBusiness), NOT a construction or installation contractor. Services are offered (sold) by MHSP;
  // the disclosure in the description states that a licensed partner performs the installation.
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": `${url}/#business`,
      name: business.name,
      description: `${seo.description} ${disclosure}`,
      slogan: business.roleLine,
      url,
      telephone: business.phoneHref.replace("tel:", ""),
      email: business.email,
      image: `${url}/opengraph-image.jpg`,
      logo: `${url}${business.logoFull.src}`,
      // Address, founding date, and areaServed are omitted until real values exist.
      ...(a.city || a.street
        ? {
            address: {
              "@type": "PostalAddress",
              ...(a.street ? { streetAddress: a.street } : {}),
              ...(a.city ? { addressLocality: a.city } : {}),
              ...(a.region ? { addressRegion: a.region } : {}),
              ...(a.postalCode ? { postalCode: a.postalCode } : {}),
              addressCountry: a.country,
            },
          }
        : {}),
      ...(serviceArea.regions.length > 0
        ? { areaServed: serviceArea.regions.map((r) => ({ "@type": "AdministrativeArea", name: r.name })) }
        : {}),
      knowsAbout: ["Manufactured home setup quotes", "Project coordination", "Customer onboarding"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Manufactured home setup services (installed by our licensed fulfillment partner)",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          offeredBy: { "@id": `${url}/#business` },
          itemOffered: { "@type": "Service", name: s.title, description: s.body },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  // Escape "<" so content can never break out of the script tag.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd() }} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-bold focus:text-navy-900"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        {/* 1–4: hook + instant proof */}
        <Hero />
        <LogoBar />
        <StatsBand />
        <CtaBand {...ctaBands.afterStats} />

        {/* 5–6: problem, then people vouching */}
        <ProblemSolution />
        <TestimonialsFeatured />
        <CtaBand {...ctaBands.afterTestimonials} />

        {/* 7–8: what we do + how */}
        <Services />
        <Process />
        <CtaBand {...ctaBands.afterProcess} />

        {/* 9–11: show the work, then more proof */}
        <Gallery />
        <TestimonialsWall />
        <CtaBand {...ctaBands.afterWall} />

        {/* Guarantee and service area render nothing until real terms and a real coverage list exist. */}
        <Guarantee />
        <ServiceArea />
        {serviceArea.regions.length > 0 && <CtaBand {...ctaBands.afterServiceArea} />}

        {/* 14–15: objections, then the ask */}
        <Faq />
        <QuoteSection />
      </main>
      <SiteFooter />
      <MobileCtaBar />
      <RevealObserver />
    </>
  );
}
