import { Helmet } from "react-helmet-async";
import { BiCheck } from "react-icons/bi";
import { AiLandingAbout } from "./AiLandingAbout";
import { AvailableButton } from "./AvailableButton";
import { Comparison } from "./Comparison";
import { Cta17 } from "./Cta17";
import { Faq4 } from "./Faq4";
import { Footer15 } from "./Footer15";
import { Navbar16 } from "./Navbar16";
import { TestimonialSlider } from "./ServiceTestimonialOptions";
import { TextLink } from "./TextLink";
import { founder, pricing, siteUrl, type FactFaq } from "../content/siteFacts";
import { buildBreadcrumbSchema, serializeJsonLd } from "../content/structuredData";

// The freelancer-vs-agency page at /compare/freelancer-vs-agency, listed on the /compare hub: the case for hiring a senior designer
// directly, with real market benchmarks and honest notes on when an agency is still the better choice.
const pageUrl = `${siteUrl}/compare/freelancer-vs-agency`;
const pageDescription =
  "Compare a senior freelance brand designer ($4,000/week, 1-week Brand Sprint) vs a traditional branding agency ($25,000–$150,000+, 6–16 weeks) by cost, timeline, stage, and who does the work.";

const fits = [
  {
    title: "Hire a senior freelancer when",
    points: [
      "You are pre-seed, seed, or Series A with a $4,000–$15,000 budget.",
      "You need a brand identity in 1 week or a brand plus website in 3–4 weeks.",
      "One or two founders make the final decisions quickly.",
      "You want direct collaboration with a 20-year senior designer—not an account manager.",
    ],
  },
  {
    title: "Hire an agency when",
    points: [
      "You have $35,000–$150,000+ budgeted for multi-month research and positioning.",
      "Multiple regions, products, or internal teams need parallel workstreams.",
      "The rollout spans physical retail, packaging lines, events, and PR at once.",
      "Procurement or your board requires a multi-person agency contract on paper.",
    ],
  },
  {
    title: "Hire neither when",
    points: [
      "The real bottleneck is distribution, sales, or product-market fit—not visual identity.",
      "You are still validating an early prototype and nobody needs to remember the brand yet.",
      "You cannot describe who your buyer is or what problem you solve. Lock that first.",
    ],
  },
];

const stageRows = [
  {
    stage: "Pre-seed / MVP launch",
    budget: "$4,000–$8,000",
    recommendation: "Senior freelancer (Brand Sprint)",
    reason: "Get a credible logo, color, type, guidelines, and launch assets in 1 week—add a pitch deck in week 2.",
  },
  {
    stage: "Seed startup (brand + site)",
    budget: "$12,000–$15,000",
    recommendation: "Senior freelancer (3–4 weeks)",
    reason: "One designer ships the identity, Figma site, and Framer or Webflow build with zero handoff drift.",
  },
  {
    stage: "Growing SMB / focused rebrand",
    budget: "$4,000–$15,000",
    recommendation: "Senior freelancer or boutique",
    reason: "Fast rebrand without 3 months of workshops—ideal for law firms, real estate teams, and consultancies.",
  },
  {
    stage: "Series B+ / enterprise rollout",
    budget: "$50,000–$150,000+",
    recommendation: "Branding agency",
    reason: "Multi-stakeholder research, large internal alignment, and simultaneous global launch channels.",
  },
];

const proofPoints = [
  { stat: "$2.5M seed", client: "NextDimension AI", detail: "Full visual identity and interactive website redesign for an AI healthcare startup.", href: "/work/next-dimension" },
  { stat: "$1.2M seed", client: "Orbio", detail: "Brand identity and launch visuals for an AI HR platform.", href: "/work/orbio" },
  { stat: "+64% conversion", client: "Elevate", detail: "Complete SaaS rebrand and marketing website redesign.", href: "/work/elevate" },
  { stat: "+540% bookings", client: "Airport Executive", detail: "Rebrand and custom website redesign for a London chauffeur service.", href: "/work/airport-executive" },
];

const faqs: FactFaq[] = [
  {
    question: "Should a seed-stage startup hire a senior freelance brand designer or a branding agency?",
    answer: `For most pre-seed and seed startups, a senior freelance brand designer is the better fit. Agencies typically quote $25,000 to $150,000+ and take 6 to 16 weeks, which drains early runway. With a senior independent designer, a complete brand identity takes one week for ${pricing.weekly} flat—leaving budget for a pitch deck or Framer/Webflow website at the same weekly rate.`,
  },
  {
    question: "How much cheaper is a senior freelance brand designer than an agency?",
    answer: `A senior independent brand designer typically costs $3,000 to $12,000 for a complete identity (or identity plus website), compared to $25,000 to $150,000+ at a traditional branding agency. My Brand Sprint is ${pricing.weekly} flat for one week, and a full month of dedicated brand, deck, and website work is ${pricing.monthly}.`,
  },
  {
    question: "What does a traditional branding agency fee actually pay for?",
    answer: "Agency retainers and project fees cover account managers, project coordinators, studio overhead, qualitative research phases, and multi-person teams. That structure is valuable for enterprise rollouts, but early-stage startups often end up paying for layers of process rather than senior design execution.",
  },
  {
    question: "Is design quality lower with a freelance brand designer than an agency?",
    answer: `Not when you hire a senior specialist. Many independent brand designers led work at top agencies before going solo—I have ${founder.experience} of experience, previously worked at ${founder.formerStudio.name}, and handle every project personally without handing work off to juniors.`,
  },
  {
    question: "Can one senior freelancer handle both brand identity and website design?",
    answer: "Yes. At Ebaq Design, Week 1 covers the complete brand identity ($4,000), Week 2 covers motion or a pitch deck ($4,000), Week 3 covers website design in Figma ($4,000), and Weeks 4–5 cover development in Framer, Webflow, or Next.js ($4,000/week)—so the brand and site look like one cohesive company.",
  },
  {
    question: "What is the main risk of hiring one person instead of an agency?",
    answer: "Schedule availability and bandwidth on massive parallel rollouts. To remove timeline risk, we lock your start date, deliverables, and feedback schedule before you pay—and the one-week Brand Sprint delivery is guaranteed.",
  },
  {
    question: "How do I vet a freelance brand designer before hiring?",
    answer: "Check complete rolled-out case studies (not just isolated logos), confirm who actually designed past agency credits, verify client reviews on LinkedIn or Contra, and get deliverables, revision scope, timeline, and full file ownership in writing.",
  },
  {
    question: "How do we get started if I want to compare my scope?",
    answer: `Book a free 15-minute intro call. We confirm whether a one-week ${pricing.weekly} Brand Sprint, a multi-week brand and website build, or a traditional agency fits your stage best. ${pricing.payment}`,
  },
];

const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: "Freelance Designer vs Branding Agency: Cost, Timeline & Fit",
    description: pageDescription,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
    author: { "@id": `${siteUrl}/#founder` },
  },
  { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
  buildBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Compare", path: "/compare" }, { name: "Freelancer vs Agency", path: "/compare/freelancer-vs-agency" }], siteUrl),
];

const eyebrow = "mb-3 font-mono text-sm uppercase tracking-wide text-brand-primary md:mb-4";
const card = "service-card relative flex flex-col rounded-xl p-6 md:p-8 after:pointer-events-none after:absolute after:inset-0 after:rounded-xl after:border after:border-black/20 after:content-['']";

export const FreelancerVsAgencyPage = () => (
  <div className="relative bg-white text-black">
    <Helmet>
      <title>Freelance Designer vs Agency: Cost &amp; Who Does the Work | Ebaq Design</title>
      <meta name="description" content="Compare a senior freelance brand designer ($4,000/week, 1-week Brand Sprint) vs a traditional branding agency ($25,000–$150,000+, 6–16 weeks) by cost, timeline, stage, and who does the work." />
      <link rel="canonical" href={pageUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:title" content="Freelance Designer vs Agency: Cost & Who Does the Work | Ebaq Design" />
      <meta property="og:description" content={pageDescription} />
      {schemas.map((schema) => (
        <script key={schema["@type"]} type="application/ld+json">{serializeJsonLd(schema)}</script>
      ))}
    </Helmet>
    <Navbar16 />
    <main>
      {/* Relume Header 1: the argument on the left, the two real market bands on the right. */}
      <section className="bg-surface-muted px-[5%] py-12 md:py-16 lg:py-20">
        <div className="container grid grid-cols-1 gap-y-12 lg:grid-cols-2 lg:items-center lg:gap-x-20">
          <header>
            <p className={eyebrow}>Freelancer vs agency</p>
            <h1 className="heading-h2 mb-5 md:mb-6">Senior freelance brand designer vs. branding agency</h1>
            <p className="max-w-md md:text-md">
              A senior freelance brand designer typically costs <strong>$3,000–$12,000</strong> and ships in <strong>1–4 weeks</strong> with direct execution, while a traditional branding agency typically charges <strong>$25,000–$150,000+</strong> over <strong>6–16 weeks</strong>. Compare real scope, timing, and who actually does the work before choosing.
            </p>
            <div className="mt-6 md:mt-8"><AvailableButton pricing /></div>
          </header>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div data-surface="white" className={card}>
              <p className="mb-2 font-mono text-sm uppercase tracking-wide text-brand-primary">Senior freelancer (Ebaq)</p>
              <p className="my-2 pricing-amount"><span className="pricing-number">{pricing.weekly}</span></p>
              <p className="mb-2 font-semibold">Brand identity in 1 week, guaranteed</p>
              <p className="text-black/60">Flat weekly rate ({pricing.weekly}/wk or {pricing.monthly}/mo). Add a website in 2–3 extra weeks. You work directly with Arek.</p>
            </div>
            <div data-surface="white" className={card}>
              <p className="mb-2 font-mono text-sm uppercase tracking-wide text-black/60">Traditional agency</p>
              <p className="my-2 pricing-amount"><span className="pricing-number">$25k–$150k+</span></p>
              <p className="mb-2 font-semibold">Typically 6 to 16 weeks</p>
              <p className="text-black/60">Includes account managers, strategists, and multi-person teams—built for larger rollouts and enterprise governance.</p>
            </div>
          </div>
        </div>
      </section>

      <Comparison
        heading={"What you pay for,\nside by side"}
        leftTitle="Senior freelancer (Ebaq)"
        rows={[
          { left: `${pricing.weekly} flat for 1-week identity ($12k–$15k with site)`, right: "$25,000–$150,000+ typical agency project fee" },
          { left: "1 week guaranteed for identity (3–4 wks with site)", right: "6–16 weeks across discovery, strategy, and reviews" },
          { left: "Direct access to one senior designer (20+ yrs, ex-C&G&H)", right: "Account manager plus mixed senior and junior team" },
          { left: "Fixed total upfront; revisions within scope included", right: "Multi-stage approvals and paid change orders" },
          { left: "Brand, motion, deck, and Framer/Webflow in one system", right: "Often split across separate teams or dev partners" },
          { left: "Best for pre-seed to Series A and focused rebrands", right: "Best for Series B+, enterprise, and global rollouts" },
        ]}
      />

      <section className="px-[5%] py-16 md:py-24 lg:py-28">
        <div className="container">
          <header className="mb-12 max-w-2xl md:mb-16">
            <p className={eyebrow}>By stage &amp; budget</p>
            <h2 className="mb-5 md:mb-6">Which model fits your startup stage?</h2>
            <p className="md:text-md text-neutral-700">
              Match the engagement model to your runway, decision speed, and launch deadline rather than defaulting to an agency pitch.
            </p>
          </header>
          <div className="overflow-x-auto rounded-xl border border-black/20 bg-white">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-black/20 bg-surface-muted font-mono text-xs uppercase tracking-wide text-black/70">
                  <th className="px-5 py-4">Company stage</th>
                  <th className="px-5 py-4">Typical budget</th>
                  <th className="px-5 py-4">Best-fit model</th>
                  <th className="px-5 py-4">Why it works</th>
                </tr>
              </thead>
              <tbody>
                {stageRows.map((row) => (
                  <tr key={row.stage} className="border-b border-black/10 last:border-b-0">
                    <td className="px-5 py-4 font-semibold text-black">{row.stage}</td>
                    <td className="px-5 py-4 whitespace-nowrap font-mono text-sm text-black">{row.budget}</td>
                    <td className="px-5 py-4 font-semibold text-brand-primary">{row.recommendation}</td>
                    <td className="px-5 py-4 text-neutral-700">{row.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
            <TextLink href="/brand-sprint">See the 1-week Brand Sprint</TextLink>
            <TextLink href="/tools/design-cost-calculator">Estimate your project cost</TextLink>
            <TextLink href="/blog/brand-identity-cost">Read the full brand identity cost guide</TextLink>
          </div>
        </div>
      </section>

      <section className="bg-surface-muted px-[5%] py-16 md:py-24 lg:py-28">
        <div className="container">
          <header className="mb-12 max-w-lg md:mb-18 lg:mb-20">
            <p className={eyebrow}>Which one fits</p>
            <h2 className="mb-5 md:mb-6">When each option is the right call</h2>
            <p className="md:text-md">An agency is not always the wrong choice, and a solo designer is not always the right one. This is the same honest advice I give on intro calls.</p>
          </header>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {fits.map(({ title, points }) => (
              <article key={title} data-surface="white" className={card}>
                <h3 className="heading-h5 mb-5 font-bold md:mb-6">{title}</h3>
                <ul className="grid gap-4">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <BiCheck aria-hidden="true" className="size-6 shrink-0 text-brand-primary" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-[5%] py-16 md:py-24 lg:py-28">
        <div className="container">
          <header className="mb-12 max-w-2xl md:mb-16">
            <p className={eyebrow}>Real client outcomes</p>
            <h2 className="mb-5 md:mb-6">Agency-level results from one senior designer</h2>
            <p className="md:text-md text-neutral-700">
              Every project below was designed and shipped directly by Arek—with verified funding, conversion, and booking outcomes.
            </p>
          </header>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {proofPoints.map((item) => (
              <article key={item.client} data-surface="white" className={card}>
                <p className="heading-h4 mb-2 text-brand-primary">{item.stat}</p>
                <h3 className="heading-h6 mb-2 font-bold text-black">{item.client}</h3>
                <p className="mb-5 flex-1 text-neutral-700">{item.detail}</p>
                <TextLink href={item.href}>Read case study</TextLink>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
            <TextLink href="/reviews">Read 11 verified LinkedIn client reviews</TextLink>
            <TextLink href="/senior-freelance-brand-designer">See how I work as a senior freelance designer</TextLink>
          </div>
        </div>
      </section>

      <AiLandingAbout heading="You work with me, start to finish" description="I’m Arek Dvornechuck, a senior brand designer in Brooklyn, New York with over 20 years of experience (formerly Chermayeff & Geismar & Haviv). I run the strategy, design the identity, animate the logo, and build the website myself—with no account manager and no junior handoff." bookingHref="/start" />
      <TestimonialSlider className="bg-surface-muted" />
      <Faq4 tagline="FAQs" heading="Freelancer or agency?" questions={faqs.map(({ question, answer }) => ({ title: question, answer }))} />
      <Cta17 heading="Find out in 15 minutes" description="Tell me what you need and I’ll tell you honestly whether a senior sprint or an agency is the right fit." />
    </main>
    <Footer15 logo={{ url: "/", src: "/ebaq-mark-one-color.svg", alt: "Ebaq Design" }} />
  </div>
);
