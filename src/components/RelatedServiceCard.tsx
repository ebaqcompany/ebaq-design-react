import { TextLink } from "./TextLink";
import type { RelatedService } from "../data/relatedServices";

// Contextual next-step card placed at the end of blog posts and podcast episodes.
// Uses <section> (not <aside>) so both HTML visitors and AI Markdown twins keep the
// contextual internal links to the matching service, case study, and pricing/reviews pages.
export const RelatedServiceCard = ({ service }: { service: RelatedService }) => (
  <section
    aria-label={service.eyebrow}
    className="not-prose mt-12 rounded-xl border border-black/20 bg-surface-muted p-6 md:p-8"
  >
    <p className="mb-2 font-mono text-sm uppercase tracking-wide text-brand-primary">
      {service.eyebrow}
    </p>
    <p className="heading-h5 mb-3 text-black">{service.heading}</p>
    <p className="mb-5 text-neutral-700">{service.body}</p>
    <div className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
      {service.links.map((link) => (
        <TextLink key={link.href} href={link.href}>
          {link.label}
        </TextLink>
      ))}
    </div>
  </section>
);
