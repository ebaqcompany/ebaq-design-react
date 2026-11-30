import { Helmet } from "react-helmet-async";
import { clientLogoClass } from "../clientLogo";
import { buildBreadcrumbSchema, serializeJsonLd } from "../content/structuredData";
import { caseStudies } from "../data/caseStudies";
import { Cta17 } from "./Cta17";
import { Footer15 } from "./Footer15";
import { Logo3 } from "./Logo3";
import { Navbar16 } from "./Navbar16";
import { testimonialClients, type TestimonialClient } from "./ServiceTestimonialOptions";
import { TestimonialPosition } from "./Testimonial32";
import { TextLink } from "./TextLink";

const siteUrl = "https://www.ebaqdesign.com";
const linkedinRecommendationsUrl =
  "https://www.linkedin.com/in/ebaqdesign/details/recommendations/?detailScreenTabIndex=0";

const pageTitle = "Client Reviews & Testimonials | Ebaq Design";
const pageDescription =
  "Verified LinkedIn recommendations and real project outcomes from founders, CEOs, and partners who worked with Arek Dvornechuck at Ebaq Design.";

// Map each verified client reviewer to their published case study slug when one exists.
const clientCaseStudySlug: Partial<Record<string, string>> = {
  "Lakshita Chhikara": "next-dimension",
  "Karim Zitouni": "elevate",
  "Pavel Bulkiewicz": "medihuanna",
  "Darla Powell": "wingnut",
  "Alan Rudt": "brevidee",
  "Chris Nixon": "airport-executive",
  "Lucas Berman": "fox-berman",
  "Jane de Abreu": "sweetgrass",
};

type EnrichedReview = TestimonialClient & {
  caseStudyUrl?: string;
  highlightStat?: { value: string; label: string };
};

const enrichedReviews: EnrichedReview[] = testimonialClients.map((client) => {
  const slug = clientCaseStudySlug[client.name];
  const study = slug ? caseStudies.find((item) => item.slug === slug) : undefined;
  const stats = study?.overview?.stats ?? [];
  // Prefer a business-outcome stat (funding, conversion, bookings, PageSpeed) over duration when present.
  const highlightStat =
    stats.find((s) => /[$+%0-9]/.test(s.value) && !/weeks?/i.test(s.value)) ?? stats[0];
  return {
    ...client,
    caseStudyUrl: study ? `/work/${study.slug}` : undefined,
    highlightStat,
  };
});

const verifiedStats = [
  {
    value: "$12.7M+",
    heading: "Funding raised across rebranded startups (SweetGrass, NextDim AI, Periti, Orbio)",
  },
  {
    value: "+64%",
    heading: "Conversion rate uplift on Elevate—and up to +540% online bookings for Airport Executive",
  },
  {
    value: "11",
    heading: "Verified LinkedIn recommendations from founders, CEOs, and repeat clients",
  },
];

const buildReviewsSchema = () => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${siteUrl}/reviews#collection`,
  name: pageTitle,
  description: pageDescription,
  url: `${siteUrl}/reviews`,
  isPartOf: { "@id": `${siteUrl}/#website` },
  about: { "@id": `${siteUrl}/#organization` },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: enrichedReviews.length,
    itemListElement: enrichedReviews.map((review, index) => ({
      "@type": "Review",
      position: index + 1,
      author: { "@type": "Person", name: review.name, jobTitle: review.position },
      reviewBody: review.quote.replace(/^"|"$/g, ""),
      url: linkedinRecommendationsUrl,
      publisher: { "@type": "Organization", name: "LinkedIn", url: "https://www.linkedin.com" },
      itemReviewed: { "@type": "ProfessionalService", "@id": `${siteUrl}/#organization`, name: "Ebaq Design", url: `${siteUrl}/` },
    })),
  },
});

const ReviewerMeta = ({ review }: { review: EnrichedReview }) => (
  <div className="flex items-center gap-4">
    <img
      src={review.avatar.src}
      alt={review.avatar.alt ?? review.name}
      loading="lazy"
      className="size-12 shrink-0 rounded-full object-cover"
    />
    <div>
      <p className="font-semibold leading-tight text-black">{review.name}</p>
      <TestimonialPosition name={review.name} position={review.position} />
    </div>
  </div>
);

// Adapted from Relume Stats 1 (Relume-library-offline/stats-sections/Stats1.tsx)
const ReviewsHeroStats = () => (
  <section className="px-[5%] pt-16 pb-12 md:pt-24 md:pb-16 lg:pt-28 lg:pb-20">
    <div className="container">
      <div className="mb-12 grid grid-cols-1 gap-y-6 md:mb-16 md:grid-cols-2 md:gap-x-12 lg:mb-20 lg:gap-x-20">
        <div>
          <p className="mb-3 font-mono font-normal uppercase tracking-wide text-sm text-brand-primary md:mb-4">
            Client reviews
          </p>
          <h1>What founders say after working with me</h1>
        </div>
        <div className="flex flex-col justify-end">
          <p className="md:text-md text-neutral-700">
            Every quote on this page is verbatim from a client recommendation on LinkedIn—paired with the real brand, website, and business results we shipped together.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-6 md:mt-8">
            <a href="/start" className="available-button">
              Book a call
            </a>
            <TextLink href={linkedinRecommendationsUrl} target="_blank" rel="noopener noreferrer">
              Verified on LinkedIn
            </TextLink>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-y-8 md:grid-cols-3 md:gap-x-8 lg:gap-x-12">
        {verifiedStats.map((stat) => (
          <div key={stat.value} className="border-l border-black/20 pl-6 md:pl-8">
            <p className="heading-h1 mb-2">{stat.value}</p>
            <p className="text-neutral-700">{stat.heading}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Adapted from Relume Testimonial 18 (Relume-library-offline/testimonial-sections/Testimonial18.tsx)
const ReviewsMasonryWall = () => (
  <section className="bg-surface-muted px-[5%] py-16 md:py-24 lg:py-28">
    <div className="container">
      <header className="mx-auto mb-12 max-w-2xl text-center md:mb-16 lg:mb-20">
        <p className="mb-3 font-mono font-normal uppercase tracking-wide text-sm text-brand-primary md:mb-4">
          Verified recommendations
        </p>
        <h2 className="mb-4 md:mb-5">Trusted by founders and repeat clients</h2>
        <p className="md:text-md text-neutral-700">
          Direct feedback from startup founders, law firm partners, and CEOs who worked with me on branding, websites, pitch decks, and motion.
        </p>
      </header>

      <div className="columns-1 gap-x-6 md:columns-2 lg:columns-3">
        {enrichedReviews.map((review) => (
          <article
            key={review.name}
            className="mb-6 inline-block w-full break-inside-avoid rounded-xl border border-black/20 bg-white p-6 md:p-8"
          >
            {(review.logo || review.highlightStat) && (
              <div className="mb-5 flex items-center justify-between gap-4">
                {review.logo ? (
                  <img
                    src={review.logo.src}
                    alt={review.logo.alt}
                    loading="lazy"
                    className={`${clientLogoClass(review.logo.scale)} ${review.logo.className ?? ""}`.trim()}
                  />
                ) : (
                  <span />
                )}
                {review.highlightStat && (
                  <span className="shrink-0 rounded-full border border-brand-primary/30 bg-brand-light px-3 py-1 font-mono text-xs uppercase tracking-wide text-black">
                    {review.highlightStat.value}
                  </span>
                )}
              </div>
            )}
            <blockquote className="text-base leading-relaxed text-black">{review.quote}</blockquote>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5">
              <ReviewerMeta review={review} />
              {review.caseStudyUrl && (
                <TextLink href={review.caseStudyUrl}>Case study</TextLink>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 text-center">
        <TextLink href={linkedinRecommendationsUrl} target="_blank" rel="noopener noreferrer">
          See all recommendations on LinkedIn
        </TextLink>
      </div>
    </div>
  </section>
);

export const ReviewsPage = () => (
  <div className="relative bg-white">
    <Helmet>
      <title>Client Reviews &amp; Testimonials | Ebaq Design</title>
      <meta name="description" content="Verified LinkedIn recommendations and real project outcomes from founders, CEOs, and partners who worked with Arek Dvornechuck at Ebaq Design." />
      <link rel="canonical" href={`${siteUrl}/reviews`} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Ebaq Design" />
      <meta property="og:url" content={`${siteUrl}/reviews`} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <script type="application/ld+json">{serializeJsonLd(buildReviewsSchema())}</script>
      <script type="application/ld+json">
        {serializeJsonLd(
          buildBreadcrumbSchema(
            [
              { name: "Home", path: "/" },
              { name: "Reviews", path: "/reviews" },
            ],
            siteUrl
          )
        )}
      </script>
    </Helmet>

    <Navbar16 />
    <main>
      <ReviewsHeroStats />
      <Logo3 />
      <ReviewsMasonryWall />
      <Cta17
        heading="Ready to be the next case study?"
        description="Tell me what you’re launching or refining and we’ll map out the right scope."
      />
    </main>
    <Footer15 logo={{ url: "/", src: "/ebaq-mark-one-color.svg", alt: "Ebaq Design" }} />
  </div>
);
