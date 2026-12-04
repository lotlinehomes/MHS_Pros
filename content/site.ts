/**
 * ============================================================================
 *  SITE CONTENT — the ONLY file you need to edit to change words, numbers,
 *  testimonials, logos, photos, phone, email, and service area.
 * ============================================================================
 *
 *  Rules of the road:
 *  - Anything marked `// PLACEHOLDER` is fake. Replace it with real, verifiable
 *    info (or delete it) before you rely on this site to sell. Do NOT ship fake
 *    testimonials, ratings, or stats as real.
 *  - Image paths point to /public. To swap a photo, drop your real file into
 *    /public/images (or /public/assets) and change the `src` here.
 *    Keep the `alt` text accurate to what the real photo shows.
 *  - Icons are picked by name from components/Icon.tsx.
 *  - COMPLIANCE: Mobile Home Setup Pros (MHSP) is the marketing, quoting, and
 *    customer-coordination front end. It does NOT hold an installer license and
 *    does NOT perform installation. All licensed manufactured-home setup and
 *    field work is performed by our licensed installation team (a licensed
 *    setup contractor — see `fulfillment` below). Keep every word on the site
 *    consistent with that —
 *    never write "we install / our crews set" as if MHSP does the work.
 *    Say "our licensed installation team", not "fulfillment partner" or "installation partner".
 *
 *  Search this file for "PLACEHOLDER" to find everything that still needs
 *  real content.
 * ============================================================================
 */

import type { IconName } from "@/components/Icon";

export type ImageRef = { src: string; alt: string; width: number; height: number };

// ---------------------------------------------------------------------------
// Business basics
// ---------------------------------------------------------------------------
export const business = {
  name: "Mobile Home Setup Pros",
  shortName: "MHS Pros",
  tagline: "Manufactured & mobile home setup, done right the first time.",
  phoneDisplay: "(336) 502-0198",
  phoneHref: "tel:+13365020198",
  email: "alex@mobilehomesetuppros.com",
  // Street address is optional for a service-area business. Leave blank to hide it.
  // No published street address yet — leave these blank so nothing dummy renders.
  address: {
    street: "",
    city: "",
    region: "",
    postalCode: "",
    country: "US",
  },
  // No published hours yet. Leave blank to hide the hours line.
  hours: "",
  // MHSP does not hold an installer license. See `fulfillment` below.
  roleLine: "Marketing, quoting & project coordination",
  // Brand logo. The header uses a tighter crop (no tagline lines); the full lockup is used in the footer.
  logo: {
    src: "/brand/mhs-pros-logo-header.webp",
    alt: "Mobile Home Setup Pros logo",
    width: 1260,
    height: 800,
  } satisfies ImageRef,
  logoFull: {
    src: "/brand/mhs-pros-logo-full.webp",
    alt: "Mobile Home Setup Pros — Site Prep, Installation, Finishing — 40 Years of Experience",
    width: 1536,
    height: 1024,
  } satisfies ImageRef,
};

// ---------------------------------------------------------------------------
// Licensed installation team — the licensed setup contractor.
// Public copy says "our licensed installation team", not "fulfillment partner".
// ---------------------------------------------------------------------------
export const fulfillment = {
  // No license number is published yet. Leave blank so the footer does not show a stand-in line.
  // When counsel confirms a required license disclosure, put that exact line here.
  licenseLine: "",
};

/** Plain-English disclosure. Shown in the footer. */
export const disclosure =
  "Mobile Home Setup Pros handles marketing, quoting, and customer support. All licensed manufactured-home installation work is performed by our licensed installation team, a licensed setup contractor.";

// ---------------------------------------------------------------------------
// SEO (title, description, Open Graph, JSON-LD all read from here)
// ---------------------------------------------------------------------------
export const seo = {
  title: "Mobile Home Setup Pros | Manufactured & Mobile Home Setup Quotes",
  description:
    "Manufactured and mobile home setup quotes with a dedicated project coordinator, for dealers, developers, investors, and homeowners. Licensed installation (blocking, leveling, anchoring, marriage lines) is performed by our licensed installation team.",
  // The official site address. Used for the canonical URL, share previews, sitemap, and Google's business data.
  // (Setting the NEXT_PUBLIC_SITE_URL env var in Vercel overrides this.)
  siteUrl: "https://mobilehomesetuppros.com",
  keywords: [
    "mobile home setup",
    "manufactured home installation",
    "mobile home blocking and leveling",
    "mobile home tie-downs",
    "multi-section marriage line",
    "mobile home skirting",
  ],
};

// ---------------------------------------------------------------------------
// Header / navigation
// ---------------------------------------------------------------------------
export const header = {
  ctaLabel: "Get a Quote",
};

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------
export const hero = {
  // Headline renders in two parts: bold slab line, then a red script line underneath.
  // PLACEHOLDER — confirm whose experience the "40 years" refers to (MHSP vs. the installation team).
  headline: "40 years of combined setup experience.",
  headlineAccent: "Level, anchored & inspection-ready.",
  subhead:
    "One point of contact from quote to final walkthrough. We scope the job and coordinate your site — the setup itself is performed by our licensed installation team, a licensed setup contractor.",
  primaryCta: "Get a setup quote",
  secondaryCtaPrefix: "Call",
  image: {
    src: "/images/work/01-finished-charcoal-white-gravel-drive.webp",
    alt: "Finished charcoal and white manufactured home with block skirting, wood entry steps and a new gravel driveway",
    width: 1448,
    height: 1086,
  } satisfies ImageRef,
  trust: {
    licensedLabel: "Licensed team installs",
    licensedSub: "By our licensed installation team", // PLACEHOLDER — legal: may need the contractor name + license #
    // The "40 years" line lives once, in the headline. This chip uses the dealer work already described in the FAQ.
    dealersLabel: "Dealers & developers",
    dealersSub: "Recurring and multi-lot projects",
    homesLabel: "1,500+ homes set", // PLACEHOLDER — confirm number and attribution
    homesSub: "Single & multi-section",
  },
};

// ---------------------------------------------------------------------------
// Logo bar
// ---------------------------------------------------------------------------
export const logoBar = {
  heading: "Trusted by dealers and developers",
  // Official marks, rasterized without redrawing. Shark Management's site has no partner-logo row.
  // Clayton — https://www.claytonhomes.com/images/clayton-logo.svg (blue #0071C8 from that file)
  // Champion — header logo from championhomes.com, on navy #03426D from their champion-homes-logo.jpg
  // Cavco — https://www.cavcohomes.com/binaries/content/gallery/cavco/logos/cavco_logo.svg
  // FEMA — https://commons.wikimedia.org/wiki/File:FEMA_logo.svg
  // LotLine — https://lotlinehomes.com/assets/lotline-logo-DWYRv3fW.png (transparent margin cropped)
  logos: [
    { src: "/assets/clayton-homes.png", alt: "Clayton Homes logo", width: 1600, height: 588 },
    { src: "/assets/champion-homes.png", alt: "Champion Homes logo", width: 1394, height: 339 },
    { src: "/assets/cavco.png", alt: "Cavco logo", width: 1600, height: 827 },
    { src: "/assets/fema.png", alt: "FEMA logo", width: 1800, height: 638 },
    { src: "/assets/lotline-homes.png", alt: "LotLine Homes logo", width: 267, height: 95 },
  ] satisfies ImageRef[],
};

// ---------------------------------------------------------------------------
// Stats band
// ---------------------------------------------------------------------------
export const stats = [
  // Count matches serviceArea.regions below. The "40 years" line stays in the hero headline only.
  { value: "6", label: "States served" },
  { value: "1,500+", label: "Homes set" }, // PLACEHOLDER
];

// ---------------------------------------------------------------------------
// Problem / solution
// ---------------------------------------------------------------------------
export const problemSolution = {
  eyebrow: "Why setup matters",
  heading: "A bad setup costs more than a good one.",
  intro:
    "The home is only as good as what it sits on. Most setup problems trace back to a rushed or sloppy set.",
  problems: [
    { title: "Failed inspections", body: "Wrong pier spacing, missing anchors, or no paperwork means a re-inspection and another week of waiting." },
    { title: "Delays that stack up", body: "A crew that no-shows or runs out of material pushes back utilities, trim-out, and your closing date." },
    { title: "Unlevel, unsealed homes", body: "Sticking doors, cracked drywall, and a leaky marriage line show up months later — on your dime." },
  ],
  solutionsHeading: "How we prevent it",
  solutions: [
    "Every set is performed by our licensed installation team to the manufacturer's installation manual and your local code — every pier, every anchor.",
    "We coordinate a site-readiness check before the home moves, so the pad, access, and materials are ready on day one.",
    "Laser-level blocking by our licensed installation team, then a re-check after the marriage line is sealed.",
    "Your project coordinator delivers photo documentation and runs the punch list at walkthrough, so the inspector sees the work.",
  ],
};

// ---------------------------------------------------------------------------
// Testimonials. Shown once, in the reviews section. The quote sidebar is a fact list, not a second copy.
// ---------------------------------------------------------------------------
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  location?: string;
  /** Only set when the star count came with the review. Do not invent one. */
  rating?: number;
  photo?: ImageRef;
};

// Verbatim Google reviews of our licensed installation team, Shark Management Group LLC
// (730 Main St #275, North Myrtle Beach, SC 29582). Do not paraphrase.
export const testimonialsSection = {
  featuredEyebrow: "Verified Google reviews",
  featuredHeading: "Reviews of our licensed installation team.",
  featuredIntro:
    "These are verified Google reviews of Shark Management Group LLC, our licensed installation team.",
  wallEyebrow: "More reviews",
  wallHeading: "Job after job, the same story.",
};

export const testimonialsFeatured: Testimonial[] = [
  {
    quote:
      "Very professional from initial conversation to delivery. They kept in touch throughout the entire process and arrived in a timely and safe manner. Highly recommend, would absolutely use again!",
    name: "Adam K.",
    role: "Google review for Shark Management Group LLC",
  },
  {
    quote: "Excellent company and Excellent work ethic. Thank you!!!",
    name: "Patricia R.",
    role: "Google review for Shark Management Group LLC",
  },
];

// Not shown. Checked Google Maps for Shark Management Group LLC (730 Main St #275, North Myrtle Beach)
// and https://reviews.birdeye.com/shark-management-group-llc-167560524205019 on Dec 4, 2026.
// The other public reviews are not manufactured or mobile home setup:
// Kevin P. — tiny house: "Used them for transporting a tiny house on wheels. I received excellent service and they were professional and precise."
// Michelle Bunnell — 5th wheel RV: "Awesome husband wife team Transported our 5th Wheel RV help level and setup. Fun and experienced will use again when we venture on to TN."
// Kyle S — boat: "Recently used Shark Management to transport a boat. Communication was great all the way through. Wouldn’t hesitate to use the service again!"

// No second review wall until there are real Mobile Home Setup Pros reviews to add.
export const testimonialsWall: Testimonial[] = [];

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------
export const servicesSection = {
  eyebrow: "Services",
  heading: "Everything it takes to set a home right.",
  intro: "One point of contact from quote to trim-out. We scope and coordinate; the licensed work is performed by our licensed installation team.",
  note: "Installation and on-site work listed above is performed by our licensed installation team. Mobile Home Setup Pros provides quoting, scheduling, and project coordination.",
};

export const services: { icon: IconName; title: string; body: string }[] = [
  { icon: "home", title: "Single & multi-section setup", body: "Singlewides, doublewides, and triples set by our licensed installation team to the manufacturer's manual and local code." },
  { icon: "level", title: "Blocking & leveling", body: "Laser-leveled blocking with proper pier spacing so the home stays square for decades." },
  { icon: "anchor", title: "Piers, anchors & tie-downs", body: "Engineered piers, ground anchors, and straps rated for your soil and wind zone." },
  { icon: "link", title: "Marriage line", body: "Halves joined, fastened, and sealed — roof, floor, and walls — so it's tight and weatherproof." },
  { icon: "plug", title: "Utility hookup coordination", body: "We line up and coordinate water, sewer, and electric connections with the appropriately licensed trades." },
  { icon: "skirting", title: "Skirting", body: "Vinyl, metal, or faux-stone skirting with ventilation, installed clean and straight." },
  { icon: "steps", title: "Steps & decks", body: "Code-compliant steps, landings, and decks so the home is ready to walk into." },
  { icon: "clipboard", title: "Trim-out & inspection-ready", body: "Interior and exterior trim-out, punch list, and documentation ready for the inspector." },
];

// ---------------------------------------------------------------------------
// Process
// ---------------------------------------------------------------------------
export const processSteps = {
  eyebrow: "How it works",
  heading: "From quote to keys in five steps.",
  // `by` shows who handles each step ("Installation team" = our licensed installation team).
  steps: [
    { title: "Request a quote", by: "Your coordinator", body: "Tell us about the home and the site. We reply within one business day and assign your project coordinator." },
    { title: "Site check", by: "Your coordinator", body: "Your coordinator confirms the pad, access, and permit requirements with you before the home ships." },
    { title: "Set & level", by: "Installation team", body: "Our licensed installation team places, blocks, levels, and anchors the home. Multi-sections are married and sealed." },
    { title: "Finish work", by: "Installation team", body: "Skirting, steps, and trim-out by our licensed installation team, while your coordinator keeps utilities and the schedule on track." },
    { title: "Final walkthrough", by: "Coordinator + team", body: "Your coordinator and the team lead walk it with you, close the punch list, and hand over photos for the inspector." },
  ],
};

// ---------------------------------------------------------------------------
// Project gallery
// ---------------------------------------------------------------------------
// Real job photos (Sept–Nov 2026), stored in /public/images/work.
export const gallery = {
  eyebrow: "Recent work",
  heading: "Recent setups.",
  intro: "Projects coordinated by Mobile Home Setup Pros and installed by our licensed installation team.",
  items: [
    { src: "/images/work/01-finished-charcoal-white-gravel-drive.webp", alt: "Finished charcoal and white manufactured home with block skirting, wood entry steps and a gravel driveway", caption: "Finished: skirted, stepped & gravel drive", width: 1448, height: 1086 },
    { src: "/images/work/02-finished-blue-white-skirted-steps.webp", alt: "Blue and white manufactured home with block skirting and new wood steps on a cleared lot", caption: "Turnkey: set, skirted & stepped", width: 1448, height: 1086 },
    { src: "/images/work/03-finished-sage-green-landscaped.webp", alt: "Sage green and white manufactured home with skirting, wood stairs, new shrubs and a gravel driveway", caption: "Turnkey finish with landscaping", width: 1448, height: 1086 },
    { src: "/images/work/04-white-home-new-wood-steps.webp", alt: "White manufactured home with black shutters set on block piers with new pressure-treated steps", caption: "New wood steps & landing", width: 1448, height: 1086 },
    { src: "/images/work/05-piers-and-tie-down-straps.webp", alt: "Stacked block piers and steel tie-down straps over a vapor barrier under a gray manufactured home", caption: "Piers & tie-down straps", width: 1448, height: 1086 },
    { src: "/images/work/06-high-piers-sloped-lot.webp", alt: "Manufactured home set on tall block piers over a vapor barrier on a sloped wooded lot", caption: "High piers on a sloped lot", width: 1448, height: 1086 },
    { src: "/images/work/07-block-piers-vapor-barrier.webp", alt: "Beige manufactured home on stacked block piers with a vapor barrier underneath", caption: "Block piers over vapor barrier", width: 1448, height: 1086 },
    { src: "/images/work/08-charcoal-home-set-on-piers.webp", alt: "Charcoal manufactured home set and leveled on block piers on a cleared wooded lot", caption: "Set & leveled on block piers", width: 1448, height: 1086 },
    { src: "/images/work/09-green-home-graded-lot.webp", alt: "Dark green and beige manufactured home set on a freshly graded lot", caption: "Set on a freshly graded lot", width: 1448, height: 1086 },
    { src: "/images/work/10-white-home-newly-set.webp", alt: "White manufactured home with black shutters newly set on block piers", caption: "Just set, ready for finishing", width: 1448, height: 1086 },
    { src: "/images/work/11-green-home-piers-going-in.webp", alt: "Light green manufactured home on block piers with vapor barrier going down", caption: "Piers & vapor barrier going in", width: 1448, height: 1086 },
    { src: "/images/work/12-white-home-sandy-lot.webp", alt: "White manufactured home with black shutters set on piers on a sandy lot", caption: "Set on a sandy lot", width: 1448, height: 1086 },
  ],
};

// ---------------------------------------------------------------------------
// Guarantee & badges
// Unconfirmed warranty terms and fake certification badges are omitted.
// Add items or badges only when the terms and the credential are real.
// ---------------------------------------------------------------------------
export const guarantee = {
  eyebrow: "Our promise",
  heading: "We stand behind every set.",
  items: [] as { icon: IconName; title: string; body: string }[],
  badges: [] as ImageRef[],
};

// ---------------------------------------------------------------------------
// Service area
// Empty regions, a null map, and a null headquarters hide the section.
// The footer list and JSON-LD areaServed follow `regions`.
// The street address lives here (the panel), not on `business.address`,
// so the footer contact block stays unchanged.
// ---------------------------------------------------------------------------
export const serviceArea = {
  eyebrow: "Service Area",
  heading: "Serving six states across the Southeast.",
  intro:
    "Headquartered in Greensboro, NC, we coordinate mobile and manufactured home setups across six states, from Virginia down to Florida and west to Tennessee. Not sure whether a site is in range? Ask.",
  regions: [
    { name: "Virginia", code: "VA", detail: "" },
    { name: "North Carolina", code: "NC", detail: "Headquarters" },
    { name: "South Carolina", code: "SC", detail: "" },
    { name: "Georgia", code: "GA", detail: "" },
    { name: "Florida", code: "FL", detail: "" },
    { name: "Tennessee", code: "TN", detail: "" },
  ],
  map: null as ImageRef | null,
  headquarters: {
    label: "Headquarters",
    street: "2020 New Garden Road, Suite E",
    locality: "Greensboro, NC 27410",
  } as { label: string; street: string; locality: string } | null,
};

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------
export const faq = {
  eyebrow: "FAQ",
  heading: "Straight answers.",
  items: [
    { q: "How much does a mobile home setup cost?", a: "It depends on the number of sections, site conditions, distance, and what's included (skirting, steps, trim-out). Most single-section setups and multi-section setups are quoted as a flat price after we know the home and the site. Send us the details and we'll give you a real number, not a range." }, // PLACEHOLDER — add real pricing guidance if you want
    { q: "How long does a setup take?", a: "A typical single-section set is done in 1–2 days. Multi-sections usually take 2–4 days depending on the marriage line, weather, and finish work. We'll give you a schedule with your quote." }, // PLACEHOLDER — confirm timelines
    { q: "Who actually installs my home?", a: "Our licensed installation team, a licensed manufactured-home setup contractor. The team does the physical installation, blocking, leveling, anchoring, marriage-line, and other on-site work. Mobile Home Setup Pros handles your quote, onboarding, scheduling, and customer support, and assigns a project coordinator who stays your single point of contact." },
    { q: "Do you handle permits and inspections?", a: "Installations are performed by our licensed installation team to code and the manufacturer's installation manual, and your coordinator will work with your inspector. Permit requirements vary by county — we'll tell you what's needed and help line up permits with our licensed installation team where allowed." },
    { q: "What's included in a standard setup?", a: "Placement, blocking and leveling, piers, anchors and tie-downs, and (for multi-sections) the marriage line. Skirting, steps/decks, trim-out, and utility coordination can be added — your quote spells out exactly what's in and what's not." },
    { q: "Can you handle multi-section homes?", a: "Yes — doublewides, triples, and larger. Our licensed installation team joins and seals the marriage line, one of the most important parts of the job and where experience shows." },
    { q: "How far will you travel?", a: "Ask with your quote request. For multi-home projects we regularly travel farther, and travel may be added to the quote." },
    { q: "Do you work with dealers and developers on volume?", a: "Yes. We work with dealers, land developers, and investors on recurring and multi-lot projects, with scheduling built around your delivery dates." },
    { q: "Can you fix a home someone else set?", a: "Often, yes. Re-leveling, re-anchoring, and marriage-line repairs can be quoted through us and are performed by our licensed installation team. Send photos with your quote request and we'll tell you what we see." },
  ],
};

// ---------------------------------------------------------------------------
// CTA bands that repeat down the page
// ---------------------------------------------------------------------------
// Three bands: after the numbers, after the process, and after the service area.
export const ctaBands = {
  afterStats: { heading: "Got a home on the way?", body: "Get a setup quote in one business day.", button: "Get a setup quote" },
  afterProcess: { heading: "Ready to lock in your setup date?", body: "Schedules fill up fast in delivery season.", button: "Get a setup quote" },
  afterServiceArea: { heading: "In our area? Let's get you on the schedule.", body: "Quotes are free and there's no obligation.", button: "Get a setup quote" },
};

// ---------------------------------------------------------------------------
// Quote form
// ---------------------------------------------------------------------------
export const quoteForm = {
  eyebrow: "Free setup quote",
  heading: "Get your setup quote.",
  intro: "About 2 minutes. The more you tell us, the faster and more accurate your quote. We reply within one business day.",
  dealerIntro: "Name, company, and where the homes are. We reply within one business day.",
  audience: {
    legend: "Who is this quote for?",
    dealer: "I'm a dealer / developer",
    homeowner: "I'm a homeowner",
  },
  dealerHomeType: [
    { value: "Single wide", label: "Single" },
    { value: "Double wide", label: "Double" },
    { value: "Triple wide or larger", label: "Multi" },
  ],
  submitLabel: "Send My Quote Request",
  submittingLabel: "Sending…",
  successHeading: "We got your request — we'll reach out within one business day.",
  successBody: "Need us sooner? Email us at",
  errorMessage: "Something went wrong sending your request. Please try again or email us at",
  // Answer choices. lib/lotstack.ts maps these exact strings to LotStack's values —
  // if you rename one, update the matching map in lib/lotstack.ts too.
  options: {
    customerType: ["Homeowner", "Dealer / retailer", "Developer", "Park / community", "Manufacturer", "Investor", "Other"],
    homeType: ["Single wide", "Double wide", "Triple wide or larger", "Not sure yet"],
    homeStatus: ["Already on site", "Being delivered", "Purchased, not scheduled", "Still shopping"],
    needHome: ["Yes", "No"],
    pad: ["Yes", "No", "Not sure"],
    yesNoUnsure: ["Yes", "No", "Not sure"],
    water: ["City / public", "Well", "Not yet", "Not sure"],
    sewer: ["City / public", "Septic", "Not yet", "Not sure"],
    skirting: ["None", "Vinyl", "Brick", "Block"],
    // LotStack's own timeframe values — sent as-is. The team schedules the actual date.
    timeframe: ["As soon as possible", "Within 30 days", "1–3 months", "3+ months", "Not sure yet"],
  },
  // Asked before the foundation cards. `value` is sent to LotStack — do not rename it.
  // Standard foundation is a dirt pad with ABS pad footers (included). Concrete footers
  // are an upgrade: required on drywall homes, optional otherwise. No prices on the form.
  drywall: {
    legend: "Does the home have drywall (Sheetrock) walls?",
    hint: "Most newer homes with the factory sheetrock option are drywall. If you're not sure, we'll confirm from the model.",
    choices: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
      { value: "unsure", label: "Not sure" },
    ] as const,
  },
  foundation: {
    legend: "Foundation",
    choices: [
      {
        value: "dirt_pad_abs",
        label: "Dirt pad with ABS pad footers",
        badge: "Standard, included",
        line: "Sufficient for most vinyl/VOG-wall homes.",
      },
      {
        value: "concrete",
        label: "Concrete footers",
        badge: "Upgrade",
        line: "Required for drywall homes. Also chosen when your county or lender requires it.",
      },
    ] as const,
    countyLabel: "My county or lender requires concrete footers.",
    notes: {
      yes: "Concrete footers are required for drywall homes.",
      unsure: "We'll confirm, and if it's drywall, concrete footers will be added.",
    },
    reasons: {
      drywall: "Required for drywall homes",
      customer: "Customer preference",
      county_lender: "County or lender requires it",
    },
  },
  // Optional add-on services (checkboxes). Keys are fixed (lib/lotstack.ts maps them to LotStack
  // price-list items); labels and hints are editable.
  services: [
    { key: "installation", label: "Home installation", hint: "Blocking, leveling, tie-downs, vapor barrier, roof cap, and joining sections" },
    { key: "trimOut", label: "Trim out", hint: "Interior & exterior trim after the set" },
    { key: "deck", label: "Deck", hint: "Pressure-treated deck" },
    { key: "steps", label: "Steps with 5×5 landing" },
    { key: "gradingLandscaping", label: "Final grading / landscaping" },
    { key: "driveway", label: "Driveway" },
    { key: "mechanical", label: "HVAC (heat pump)" },
    { key: "electrical", label: "Electrical hookup", hint: "Meter base to panel" },
    { key: "plumbing", label: "Plumbing, sewer & water hookup" },
    { key: "demolition", label: "Demolition of an existing home or structure" },
  ],
  needHomeConsentLabel:
    "It's OK to share my details with CostPlus Home Co., our home partner, so they can help me find a home.",
  photosHint: "Up to 6 photos of the lot or home. They help us quote accurately.",
  sections: {
    contact: "About you",
    property: "Property location",
    home: "The home",
    site: "Site & foundation",
    services: "What do you need?",
    timing: "Timing & details",
  },
  smsConsentLabel:
    "I agree to receive text messages from Mobile Home Setup Pros about my quote and setup. Message & data rates may apply. Reply STOP to opt out. Consent is not a condition of purchase.", // PLACEHOLDER — have this reviewed for your SMS provider/TCPA
  privacyNote: "We never sell your info.",
  sideHeading: "Why customers pick us",
};

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------
export const footer = {
  blurb: "Quoting, onboarding, and project coordination for manufactured and mobile home setups — for dealers, developers, investors, and homeowners.",
  links: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
};
