import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useMediaQuery } from "./ui";
import { isVideoSrc, LazyVideo } from "./Media";
import { Layout527Defaults } from "./Layout527";
import { TextLink } from "./TextLink";

const portfolio22Labels = ["Logo Design", "Colors & Fonts", "Stationery", "Social", "UI Design", "Websites", "Ads"];
export const portfolio22Services = [
  ...Layout527Defaults.hoverLinks.slice(0, 7).map((item, index) => ({
    ...item,
    label: portfolio22Labels[index],
    caseStudyHref: "/work/aero",
  })),
  {
    url: "#",
    heading: "More",
    label: "More",
    caseStudyHref: "/work/aero",
    image: {
      src: "/case-study/aero-more.webp",
      alt: "More brand design work",
    },
  },
];

export type PreviewItem = { caseStudyHref?: string; label: string; description?: string; image: { src: string; alt?: string; poster?: string } };

type Layout350PreviewProps = {
  id?: string;
  idPrefix?: string;
  eyebrow?: string;
  heading?: string;
  link?: { href: string; label: string };
  // Landing pages pass their own case-study media. Keep it 16:9: the preview frame is aspect-video.
  items?: PreviewItem[];
};

const ServiceMedia = ({ src, alt, poster, href, initial = false }: { href?: string; src: string; alt?: string; poster?: string; initial?: boolean }) => {
  const reduceMotion = useReducedMotion();

  const media = (
    <div className="aspect-video w-full overflow-hidden">
      {isVideoSrc(src) ? (
      <LazyVideo
        key={src}
        src={src}
        aria-label={alt}
        className="size-full object-contain"
        autoPlay={!reduceMotion}
        loop={!reduceMotion}
        eager={initial}
        poster={poster ?? (initial && src === "/case-study/AeroGridAll-4K-30fps.mp4" ? "/case-study/aero-logo-preview-poster.jpg" : undefined)}
        preload={initial ? "auto" : "metadata"}
      />
      ) : (
        <img key={src} src={src} alt={alt} loading="lazy" decoding="async" className="size-full object-contain" />
      )}
    </div>
  );
  return href ? <a href={href} aria-label={alt} className="block">{media}</a> : media;
};

export const Layout350Preview = ({ id, idPrefix = "portfolio22-service", eyebrow = "What I offer", heading = "Everything your brand needs", items = portfolio22Services, link }: Layout350PreviewProps) => {
  const headingId = idPrefix === "portfolio22-service" ? "layout350-preview-heading" : `${idPrefix}-heading`;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const isMobile = useMediaQuery("(max-width: 767px)");
  const activeItem = items[activeIndex] ?? items[0];

  const restoreInitialPreview = () => {
    setActiveIndex(0);
    setIsInteracting(false);
  };

  return (
    <section id={id} className="overflow-hidden bg-black px-[5%] py-16 text-white md:py-24 lg:py-28" aria-labelledby={headingId}>
      <div className="container">
        <div className="mb-12 max-w-4xl md:mb-16 lg:mb-20">
          <p className="mb-3 font-mono font-normal uppercase tracking-wide text-sm text-brand-primary md:mb-4">{eyebrow}</p>
          <h2 id={headingId}>{heading}</h2>
          {link && <TextLink href={link.href} className="mt-6 text-white">{link.label}</TextLink>}
        </div>

        <div className="grid items-start gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:gap-12">
          <div className="sticky top-24 hidden md:block">
            <ServiceMedia href={activeItem.caseStudyHref} src={activeItem.image.src} alt={activeItem.image.alt} poster={activeItem.image.poster} initial={activeIndex === 0} />
          </div>

          <div
            className="flex flex-col gap-5"
            onMouseLeave={restoreInitialPreview}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) restoreInitialPreview();
            }}
          >
            {items.map((item, index) => {
              const isActive = activeIndex === index;
              const isDimmed = isInteracting && !isActive;
              const isExpanded = expandedIndex === index;

              return (
                <div key={item.label}>
                  <button
                    id={`${idPrefix}-trigger-${index}`}
                    type="button"
                    aria-describedby={item.description ? `${idPrefix}-description-${index}` : undefined}
                    aria-expanded={isMobile ? isExpanded : undefined}
                    aria-controls={isMobile ? `${idPrefix}-panel-${index}` : undefined}
                    aria-label={isMobile ? `${isExpanded ? "Hide" : "Show"} ${item.label} preview` : `Preview ${item.label}`}
                    onMouseEnter={() => {
                      if (!isMobile) {
                        setActiveIndex(index);
                        setIsInteracting(true);
                      }
                    }}
                    onFocus={() => {
                      if (!isMobile) {
                        setActiveIndex(index);
                        setIsInteracting(true);
                      }
                    }}
                    onClick={() => {
                      if (isMobile) {
                        setExpandedIndex((currentIndex) => currentIndex === index ? null : index);
                        return;
                      }
                      setActiveIndex(index);
                      setIsInteracting(true);
                    }}
                    className={`portfolio22-service group inline-block rounded-none bg-transparent p-0 text-left transition-colors duration-200 hover:text-brand-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary ${
                      isDimmed ? "text-white/35" : ""
                    }`}
                  >
                    <span className="heading-h4 block">{item.label}</span>
                  </button>
                  {item.description && <p id={`${idPrefix}-description-${index}`} className="mt-2 text-white/80">{item.description}</p>}
                  {isExpanded && (
                    <div
                      id={`${idPrefix}-panel-${index}`}
                      role="region"
                      aria-labelledby={`${idPrefix}-trigger-${index}`}
                      className="mt-5 md:hidden"
                    >
                      <ServiceMedia href={item.caseStudyHref} src={item.image.src} alt={item.image.alt} poster={item.image.poster} initial={index === 0} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
