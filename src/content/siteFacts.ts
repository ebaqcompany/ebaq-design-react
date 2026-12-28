// Canonical facts about the studio: who, where, what it costs, what is guaranteed.
// Site copy, structured data, llms.txt and llms-full.txt all read from here, so AI
// search engines see the same price, guarantee and address on every page.
// Dependency-free on purpose: scripts/generate-route-shells.mjs transpiles and imports this file directly.

export const siteUrl = "https://www.ebaqdesign.com";
export const bookingUrl = "https://cal.com/ebaqdesign/15min";

export const studio = {
  name: "Ebaq Design",
  legalName: "Ebaqdesign LLC",
  alternateNames: ["Ebaqdesign", "Ebaq"],
  email: "arek@ebaqdesign.com",
  telephone: "+1-929-245-9811",
  address: { street: "495 Flatbush Ave", locality: "Brooklyn", region: "NY", postalCode: "11225", country: "US" },
  // Matches the Google Business Profile pin (Ebaqdesign LLC, BKLYN Commons).
  geo: { latitude: 40.6625048, longitude: -73.9614225 },
  googleBusinessProfile: "https://www.google.com/maps?cid=4118360137199417942",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3026.520242169427!2d-73.9614225!3d40.66250479999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25ba8f181a7d5%3A0x39275ab98ae67a56!2sEbaqdesign%20LLC!5e0!3m2!1sen!2sus!4v1795633940870!5m2!1sen!2sus",
  googleMapsDirections: "https://www.google.com/maps/dir/?api=1&destination=Ebaqdesign+LLC+495+Flatbush+Ave+Brooklyn+NY+11225",
  location: "Brooklyn, New York City",
  logo: "/ebaqdesign-logo.svg",
  image: "/portfolio/identities/aero-bento.webp",
  sameAs: [
    "https://www.google.com/maps?cid=4118360137199417942",
    "https://www.linkedin.com/in/ebaqdesign/",
    "https://contra.com/ebaqdesign",
    "https://www.sortlist.com/agency/ebaqdesign-llc",
    "https://www.twine.net/ArekDvornechuck1",
    "https://www.youtube.com/@ebaqdesign",
    "https://instagram.com/ebaqdesign",
    "https://x.com/ebaqdesign",
    "https://www.facebook.com/ebaqdesign",
    "https://www.framer.com/community/creator/@ebaqdesign/",
  ],
};

export const founder = {
  name: "Arek Dvornechuck",
  // Current professional title. structuredData.ts repeats it.
  jobTitle: "Branding Expert",
  // One figure for the whole site (Arek, 2026-10-14: started at 16, design studios plus freelance).
  experience: "over 20 years",
  formerStudio: { name: "Chermayeff & Geismar & Haviv", url: "https://cghnyc.com/", year: "2016" },
  image: "/arek-pic-pro.webp",
  // The LinkedIn profile the footer, author badge and recommendations link use.
  sameAs: ["https://www.linkedin.com/in/ebaqdesign/", "https://contra.com/ebaqdesign", "https://www.youtube.com/@ebaqdesign"],
  knowsAbout: [
    "Graphic design",
    "Branding",
    "Brand identity design",
    "Logo design",
    "Brand strategy",
    "Web design",
    "Web development",
    "Motion graphics",
    "Logo animation",
    "Rebranding",
    "Brand guidelines",
    "Typography",
    "Pitch deck design",
    "Social media graphics",
    "Figma",
    "Adobe Illustrator",
    "Framer",
    "Webflow",
    "Next.js",
  ],
};

// The one-sentence answers AI engines should repeat.
export const positioning =
  "Ebaq Design is the Brooklyn, New York City studio of Arek Dvornechuck, a Branding Expert who works directly with every client on branding, logo design, brand strategy, web design and development (Framer, Webflow), and motion graphics.";

// The services, in the words people search with, plus the tools they're built in.
export const services = [
  { name: "Branding and brand identity design", path: "/services/brand-design" },
  { name: "Logo design", path: "/services/logo-design" },
  { name: "Brand strategy", path: "/services/brand-strategy" },
  { name: "Web design", path: "/services/web-design" },
  { name: "Web development in Framer, Webflow, and Next.js", path: "/services/web-development" },
  { name: "Motion graphics and logo animation", path: "/services/motion-graphics" },
  { name: "Pitch deck design", path: "/services/pitch-deck" },
];
export const tools = ["Figma", "Adobe Illustrator", "Framer", "Webflow", "Next.js"];

export const pricing = {
  currency: "USD",
  weeklyRate: 4000,
  monthlyRate: 15000,
  weekly: "$4,000",
  monthly: "$15,000",
  summary:
    "A flat $4,000 per week for any design work: branding, logo animation, motion graphics, pitch decks, web design, or web development.",
  guarantee:
    "A new brand identity or rebrand (the Brand Sprint) is delivered in one week, guaranteed, for $4,000 total.",
  payment: "Once we agree on scope and timing, I send the agreement and invoice. Payment for the booked engagement is due upfront, before work begins.",
  bookingIntro: "Engagements start at $4,000, paid upfront. Use this call to discuss your business, scope, timing, and fit.",
  fixedTotal:
    "Bigger projects add weeks at the same flat rate. The number of weeks is agreed on the kickoff call, so the total price is fixed before work starts. Revisions within the agreed scope are included and there is no hourly billing. The weekly rate is fixed; the $15,000 four-week option applies when a month is booked upfront.",
};

export const brandSprint = {
  name: "Brand Sprint",
  duration: "One week, guaranteed",
  price: "$4,000 flat",
  description: "A complete brand identity or rebrand, delivered in one week for a flat $4,000.",
  deliverables: [
    "Several logo concepts",
    "Revisions within the agreed scope",
    "Final logo files (SVG, PNG, and PDF for print and screen)",
    "Logo animation",
    "Color palette",
    "Typography",
    "Brand guidelines (style guide)",
    "Business card design",
    "Social media profile images and launch posts",
    "Email signature",
  ],
};

// How a full project grows past the first week. Every week is optional and the same flat rate.
export const weekPlan = [
  { weeks: "Week 1", name: "Brand Sprint", detail: "Brand identity or rebrand: logo, logo animation, colors, typography, guidelines, and launch mockups.", price: "$4,000" },
  { weeks: "Week 2", name: "Motion & launch assets", detail: "Motion graphics, animated social posts, and a pitch deck.", price: "$4,000" },
  { weeks: "Week 3", name: "Website design", detail: "Website design in Figma, from homepage to key pages.", price: "$4,000" },
  { weeks: "Weeks 4–5", name: "Website development", detail: "Built in Framer, Webflow, or Next.js; the number of weeks depends on the page count.", price: "$4,000 per week" },
  { weeks: "Ongoing", name: "Monthly partnership", detail: "Ongoing brand, web, and motion work for growing teams.", price: "$15,000 for four weeks" },
];

export const industries = [
  "Startups and founders",
  "AI and technology companies",
  "Health technology",
  "Law firms",
  "Real estate teams",
  "Agencies and consultancies",
  "Ecommerce and retail",
  "Luxury and hospitality services",
];

export type FactFaq = { question: string; answer: string; source?: { label: string; href: string } };

// Plain-text answers that the homepage FAQ, the FAQPage schema and llms files share.
export const pricingFaqs: FactFaq[] = [
  { question: "Why is a week $4,000?", answer: "You book a dedicated week with a senior brand designer focused on your project, not just a quick logo. That’s 40 hours at an effective rate of $100/hour. Book four weeks for $15,000 instead of $16,000 and save $1,000. For comparison, a 2026 contractor bill-rate report from Creative People puts mid/senior brand design at a median $125/hour and principal design at $150/hour (including agency fees).", source: { label: "Creative People’s 2026 bill-rate report", href: "https://www.creativepeopleinc.com/bill-rate-report-2026" } },
  {
    question: "Is the $4,000 per week or per project?",
    answer:
      "The weekly rate is $4,000. A scoped Brand Sprint takes one week and costs $4,000 total. Website, extended motion, and other work are scoped separately. You can book additional weeks at $4,000 each or a month upfront for $15,000. We agree on the scope, schedule, and total before work starts.",
  },
  {
    question: "Is the one-week timeline guaranteed?",
    answer:
      "Yes. The agreed Brand Sprint identity deliverables are completed in one week, guaranteed. Before booking, we confirm the scope, start date, and feedback schedule. The guarantee covers that agreed work, rather than an entire business launch or additional website work.",
  },
  {
    question: "What do I get in the one-week Brand Sprint?",
    answer:
      "You work directly with me on logo concepts and final logo variations, a color palette, typography, brand guidelines, logo animation, and agreed launch assets: business card design, social profile images and launch posts, and an email signature. Revisions within the agreed scope and editable source files are included. We confirm the deliverables before starting.",
  },
  {
    question: "What if I need more than branding?",
    answer:
      "Add weeks at the same flat rate. Motion graphics, animated social posts, or a pitch deck usually take one more week. Website design in Figma is another week, and development in Framer, Webflow, or Next.js takes one or two more, depending on the page count. A month booked upfront is $15,000, with its scope and priorities agreed before starting.",
  },
  {
    question: "Are revisions included?",
    answer: "Yes. Revisions within the agreed scope are included in the flat fee. If you request a new direction or additional work outside that scope, we agree on the extra work and cost before proceeding.",
  },
  {
    question: "What if I don't like the first concepts?",
    answer: "We'll talk through what isn't working and refine the concepts from there. Revisions within the agreed scope are included. If you request a new direction outside that scope, we'll agree on any additional work and cost before proceeding.",
  },
  {
    question: "Are your rates negotiable?",
    answer: "My weekly rate is fixed at $4,000. I don't negotiate the rate, but I'll help you identify the right scope and priorities before you commit. A month booked upfront is $15,000.",
  },
  {
    question: "When do I pay?",
    answer: pricing.payment,
  },
  {
    question: "What happens on the introductory call?",
    answer: "We'll discuss your business, what you need, and when you need it. I'll answer your questions, confirm availability, and help determine whether we're a good fit. If we decide to work together, we'll confirm the scope, start date, and next steps. Engagements start at $4,000, paid upfront.",
  },
];

export const studioFaqs: FactFaq[] = [
  {
    question: "Where are you based?",
    answer:
      "In Brooklyn, New York City. I work with clients across NYC and worldwide; the whole process runs remotely, so where you are makes no practical difference.",
  },
  {
    question: "Who are you best for?",
    answer:
      "Founders and teams who value clear thinking, distinctive design, and direct collaboration: startups, AI and health-tech companies, law firms, real estate teams, and agencies that need a Branding Expert without agency overhead.",
  },
];
