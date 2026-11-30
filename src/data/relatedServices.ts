// Maps any blog article or podcast episode to the most relevant service/industry money page,
// case study, and CTA so editorial content passes contextual links and buyer traffic directly
// to commercial pages. Specific topic/industry matches win over broad category fallbacks.

export type ServiceLink = { label: string; href: string };

export type RelatedService = {
  eyebrow: string;
  heading: string;
  body: string;
  links: ServiceLink[];
  workSlug: string;
  ctaHeading: string;
  ctaDescription: string;
};

const targets = {
  aiHealthcare: {
    eyebrow: "AI healthcare & biotech branding",
    heading: "Need a brand and website for an AI health or biotech company?",
    body: "I design brand identities in one week for $3,000 flat and build custom Framer, Webflow, or Next.js websites that earn trust from clinicians and investors.",
    links: [
      { label: "AI healthcare branding", href: "/ai-healthcare-branding" },
      { label: "NextDimension AI case study", href: "/work/next-dimension" },
      { label: "Pricing", href: "/pricing" },
    ],
    workSlug: "next-dimension",
    ctaHeading: "Building in health tech or biotech?",
    ctaDescription: "I design brand identities and websites for AI healthcare and health tech companies.",
  },
  aiStartup: {
    eyebrow: "AI startup branding",
    heading: "Building an AI startup that shouldn't look like a template?",
    body: "Work directly with a senior designer on a complete brand identity in one week for $3,000, with pitch decks and websites scoped at the same weekly rate.",
    links: [
      { label: "AI startup branding", href: "/ai-startup-branding" },
      { label: "Orbio case study", href: "/work/orbio" },
      { label: "Brand Sprint", href: "/brand-sprint" },
    ],
    workSlug: "orbio",
    ctaHeading: "Building an AI startup?",
    ctaDescription: "I design logos, brand identities, pitch decks, and websites for AI startups.",
  },
  saasWeb: {
    eyebrow: "SaaS website design",
    heading: "Need a SaaS website that explains the product and converts demos?",
    body: "I design high-converting SaaS marketing sites in Figma ($3,000/week) and ship them in Framer, Webflow, or Next.js without agency overhead.",
    links: [
      { label: "SaaS web design", href: "/saas-web-design" },
      { label: "SaaS branding", href: "/saas-branding" },
      { label: "Elevate case study", href: "/work/elevate" },
    ],
    workSlug: "elevate",
    ctaHeading: "Building a SaaS or AI website?",
    ctaDescription: "I design and build startup websites that explain the product fast and turn visitors into demos.",
  },
  saasBranding: {
    eyebrow: "SaaS branding",
    heading: "Ready to make your SaaS startup look like the category leader?",
    body: "Get a complete SaaS visual identity—logo, app icon, logo animation, colors, typography, and guidelines—in one week for $3,000 flat.",
    links: [
      { label: "SaaS branding", href: "/saas-branding" },
      { label: "Elevate case study", href: "/work/elevate" },
      { label: "Client reviews", href: "/reviews" },
    ],
    workSlug: "elevate",
    ctaHeading: "Building a SaaS brand?",
    ctaDescription: "I design logos, app icons, and brand identities for SaaS and AI startups.",
  },
  lawFirm: {
    eyebrow: "Law firm branding",
    heading: "Building or modernizing a law firm brand?",
    body: "I design authoritative identities and Framer/Webflow websites for modern law firms—delivered directly by a senior designer at $3,000 per week.",
    links: [
      { label: "Law firm branding", href: "/law-firm-branding" },
      { label: "Fox Berman case study", href: "/work/fox-berman" },
      { label: "Pricing", href: "/pricing" },
    ],
    workSlug: "fox-berman",
    ctaHeading: "Need a sharper law firm brand?",
    ctaDescription: "I design logos, brand identities, and websites for law firms.",
  },
  realEstate: {
    eyebrow: "Real estate branding",
    heading: "Standing out in real estate starts with a cohesive identity",
    body: "I design logos, signage, listing collateral, and websites for real estate teams, agents, and brokerages—starting with a one-week $3,000 Brand Sprint.",
    links: [
      { label: "Real estate branding", href: "/real-estate-branding" },
      { label: "Savory (Compass) case study", href: "/work/savory" },
      { label: "Brand Sprint", href: "/brand-sprint" },
    ],
    workSlug: "savory",
    ctaHeading: "Building a real estate brand?",
    ctaDescription: "I design brand identities, signage, and websites for real estate teams, agents, and brokerages.",
  },
  luxury: {
    eyebrow: "Luxury & premium branding",
    heading: "Building a luxury or hospitality brand?",
    body: "I craft refined wordmarks, monograms, packaging-ready systems, and custom websites for luxury and hospitality brands at a flat weekly rate.",
    links: [
      { label: "Luxury branding", href: "/luxury-branding" },
      { label: "Airport Executive case study", href: "/work/airport-executive" },
      { label: "Client reviews", href: "/reviews" },
    ],
    workSlug: "airport-executive",
    ctaHeading: "Building a premium brand?",
    ctaDescription: "I design monograms, logos, and refined brand identities for luxury and premium brands.",
  },
  cannabis: {
    eyebrow: "Cannabis branding",
    heading: "Launching a cannabis brand or dispensary?",
    body: "I design compliant, memorable logos, packaging systems, and websites for cannabis brands and dispensaries—working directly with founders.",
    links: [
      { label: "Cannabis branding", href: "/cannabis-branding" },
      { label: "SweetGrass case study", href: "/work/sweetgrass" },
      { label: "Pricing", href: "/pricing" },
    ],
    workSlug: "sweetgrass",
    ctaHeading: "Building a cannabis brand?",
    ctaDescription: "I design logos, packaging, and websites for dispensaries and cannabis brands.",
  },
  consultancy: {
    eyebrow: "Consultancy & B2B branding",
    heading: "Moving your consultancy or B2B firm upmarket?",
    body: "I help consultancies, advisory practices, and B2B firms build credible identities, sales decks, and websites in focused $3,000 weekly sprints.",
    links: [
      { label: "Consultancy branding", href: "/consultancy-branding" },
      { label: "Periti case study", href: "/work/periti" },
      { label: "Pricing", href: "/pricing" },
    ],
    workSlug: "periti",
    ctaHeading: "Need a sharper consultancy brand?",
    ctaDescription: "I design logos, positioning, pitch decks, and websites for consultancies and B2B firms.",
  },
  whiteLabel: {
    eyebrow: "Agency & white-label partner",
    heading: "Need senior brand design capacity for your agency?",
    body: "I partner directly with marketing and digital agencies on white-label brand identities, logo systems, and Framer/Webflow builds at a flat $3,000/week.",
    links: [
      { label: "White-label branding", href: "/white-label-branding" },
      { label: "Marketing agency branding", href: "/marketing-agency-branding" },
      { label: "Pricing", href: "/pricing" },
    ],
    workSlug: "wingnut",
    ctaHeading: "Looking for a senior white-label partner?",
    ctaDescription: "Fixed weekly sprints and guaranteed one-week identity turnaround for agency teams.",
  },
  nyc: {
    eyebrow: "New York City studio",
    heading: "Looking for a senior brand designer in NYC?",
    body: "Based in Brooklyn with 20+ years of experience (formerly Chermayeff & Geismar & Haviv), I deliver complete brand identities in one week for $3,000 flat.",
    links: [
      { label: "Branding in New York", href: "/new-york-branding" },
      { label: "Senior freelance brand designer", href: "/senior-freelance-brand-designer" },
      { label: "Client reviews", href: "/reviews" },
    ],
    workSlug: "savory",
    ctaHeading: "Looking for a senior brand designer in NYC?",
    ctaDescription: "Work directly with Arek in Brooklyn on a one-week Brand Sprint, website, or pitch deck.",
  },
  framer: {
    eyebrow: "Framer design & development",
    heading: "Want a custom Framer website built to match your brand?",
    body: "I design sites in Figma and build them in Framer with custom motion, clean SEO structure, and a CMS your team can edit—at $3,000 per week.",
    links: [
      { label: "Framer designer", href: "/framer-designer" },
      { label: "Web development", href: "/services/web-development" },
      { label: "Framer vs Webflow", href: "/compare/framer-vs-webflow" },
    ],
    workSlug: "fox-berman",
    ctaHeading: "Want a custom Framer website?",
    ctaDescription: "I design websites in Figma and build them in Framer, with motion and a CMS your team can edit.",
  },
  webflow: {
    eyebrow: "Webflow design & development",
    heading: "Hiring a senior Webflow designer and developer?",
    body: "Work directly with one senior designer from Figma concepts through Webflow build, CMS setup, and launch—billed at a flat $3,000 per week.",
    links: [
      { label: "Webflow designer", href: "/webflow-designer" },
      { label: "Web development", href: "/services/web-development" },
      { label: "Framer vs Webflow", href: "/compare/framer-vs-webflow" },
    ],
    workSlug: "airport-executive",
    ctaHeading: "Need a senior Webflow designer?",
    ctaDescription: "I design in Figma and ship clean, maintainable Webflow sites with predictable weekly pricing.",
  },
  webDesign: {
    eyebrow: "Website design & development",
    heading: "Planning a website redesign or new marketing site?",
    body: "One week for website design in Figma ($3,000) and one to two weeks for development in Framer, Webflow, or Next.js—agreed upfront before work starts.",
    links: [
      { label: "Web design", href: "/services/web-design" },
      { label: "Web development", href: "/services/web-development" },
      { label: "Design cost calculator", href: "/tools/design-cost-calculator?scope=website" },
    ],
    workSlug: "elevate",
    ctaHeading: "Ready to redesign your website?",
    ctaDescription: "Get a custom Figma design and Framer, Webflow, or Next.js build at a flat weekly rate.",
  },
  pitchDeck: {
    eyebrow: "Pitch deck & fundraising design",
    heading: "Preparing a brand and pitch deck before your next round?",
    body: "I design investor pitch decks and launch-ready startup identities—helping clients like NextDim AI ($2.5M seed) and Orbio ($1.2M seed) close rounds.",
    links: [
      { label: "Pitch deck design", href: "/services/pitch-deck" },
      { label: "Brand Sprint ($3,000)", href: "/brand-sprint" },
      { label: "Client reviews", href: "/reviews" },
    ],
    workSlug: "next-dimension",
    ctaHeading: "Raising a seed or Series A round?",
    ctaDescription: "I design cohesive startup identities and investor pitch decks built to close rounds.",
  },
  motion: {
    eyebrow: "Motion graphics & logo animation",
    heading: "Want to bring your logo and brand to life in motion?",
    body: "Every one-week Brand Sprint includes a custom logo animation, and dedicated motion weeks cover Lottie, Rive, product demos, and launch assets.",
    links: [
      { label: "Motion graphics", href: "/services/motion-graphics" },
      { label: "Brand Sprint", href: "/brand-sprint" },
      { label: "See my work", href: "/work" },
    ],
    workSlug: "aero",
    ctaHeading: "Ready to set your brand in motion?",
    ctaDescription: "Logo animation, Lottie/Rive UI motion, and launch graphics at a flat weekly rate.",
  },
  hiringModel: {
    eyebrow: "Senior independent alternative",
    heading: "Comparing freelancers, subscriptions, and branding agencies?",
    body: "Work directly with a senior designer with 20+ years of experience—one-week Brand Sprint for $3,000 flat, or ongoing monthly support for $10,000.",
    links: [
      { label: "Freelancer vs agency", href: "/compare/freelancer-vs-agency" },
      { label: "Senior freelance brand designer", href: "/senior-freelance-brand-designer" },
      { label: "Pricing", href: "/pricing" },
    ],
    workSlug: "next-dimension",
    ctaHeading: "Want agency-level work without agency overhead?",
    ctaDescription: "Work directly with Arek at a flat $3,000/week with scope and timeline agreed upfront.",
  },
  brandStrategy: {
    eyebrow: "Brand strategy & positioning",
    heading: "Need clarity on positioning before you design or rebrand?",
    body: "I help founders sharpen positioning, messaging, naming direction, and visual identity so every touchpoint tells one clear story.",
    links: [
      { label: "Brand strategy", href: "/services/brand-strategy" },
      { label: "Brand Sprint ($3,000)", href: "/brand-sprint" },
      { label: "Client reviews", href: "/reviews" },
    ],
    workSlug: "periti",
    ctaHeading: "Ready to sharpen your brand strategy?",
    ctaDescription: "Turn positioning and messaging into a distinctive visual identity and website.",
  },
  logoDesign: {
    eyebrow: "Logo & visual identity design",
    heading: "Need a distinctive logo and complete visual identity?",
    body: "In one week for $3,000 flat, you get several logo concepts, final files, logo animation, color palette, typography, brand guidelines, and launch assets.",
    links: [
      { label: "Logo design", href: "/services/logo-design" },
      { label: "Brand identity design", href: "/services/brand-design" },
      { label: "Brand Sprint ($3,000)", href: "/brand-sprint" },
    ],
    workSlug: "airport-executive",
    ctaHeading: "Ready to build a brand people remember?",
    ctaDescription: "Get a complete brand identity or rebrand in one week for $3,000 flat.",
  },
} satisfies Record<string, RelatedService>;

const byPattern: [RegExp, RelatedService][] = [
  [/\b(healthcare|health-tech|biotech|pharma|medical|hospital|clinic|dental|medihuanna)\b/i, targets.aiHealthcare],
  [/\b(ai-startup|ai-company|artificial-intelligence|ai-brand)\b/i, targets.aiStartup],
  [/\b(saas-website|ai-startup-landing-page|saas-web)\b/i, targets.saasWeb],
  [/\b(saas|tech-startup|software-logo|b2b-tech)\b/i, targets.saasBranding],
  [/\b(law-firm|legal|attorney|lawyer)\b/i, targets.lawFirm],
  [/\b(real-estate|proptech|architecture|interior|construction|mortgage)\b/i, targets.realEstate],
  [/\b(cannabis|dispensary|marijuana|hemp|cbd)\b/i, targets.cannabis],
  [/\b(luxury|fashion|jewelry|watch|hotel|hospitality|whiskey|vodka|wine|champagne|beauty|cosmetic)\b/i, targets.luxury],
  [/\b(consultan|advisory|b2b|vc-logo|venture|bank-logo|finance|insurance|accounting)\b/i, targets.consultancy],
  [/\b(white-label|marketing-agency)\b/i, targets.whiteLabel],
  [/\b(nyc|new-york|brooklyn|manhattan)\b/i, targets.nyc],
  [/\b(framer)\b/i, targets.framer],
  [/\b(webflow)\b/i, targets.webflow],
  [/\b(pitch-deck|fundraising|investor|seed-round|series-a)\b/i, targets.pitchDeck],
  [/\b(motion|animation|animated|lottie|rive|video-brand)\b/i, targets.motion],
  [/\b(website|web-design|landing-page|redesign-cost|wordpress|shopify|squarespace|wix)\b/i, targets.webDesign],
  [/\b(freelanc|designjoy|subscription|questions-to-ask|hiring|hire-|agencies|agency|sprint-vs|worth-it|cost|pricing)\b/i, targets.hiringModel],
  [/\b(strategy|positioning|naming|name|slogan|tagline|archetype|voice|messaging|story|mission|vision|purpose|architecture|audit|workshop|equity|personality|rebrand)\b/i, targets.brandStrategy],
];

const byCategory: Record<string, RelatedService> = {
  "Web Design": targets.webDesign,
  "Brand Strategy": targets.brandStrategy,
  "Buying Guides": targets.hiringModel,
  Naming: targets.brandStrategy,
  Branding: targets.logoDesign,
  "Logo Design": targets.logoDesign,
  Marketing: targets.brandStrategy,
};

export const relatedService = (slug: string, category?: string, title?: string): RelatedService => {
  const haystack = `${slug} ${title ?? ""}`;
  return (
    byPattern.find(([pattern]) => pattern.test(haystack))?.[1] ??
    (category ? byCategory[category] : undefined) ??
    targets.logoDesign
  );
};
