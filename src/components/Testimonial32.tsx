import React from "react";
import { useTestimonialAutoplay } from "../hooks/useTestimonialAutoplay";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui";
import { clientLogoClass, type ClientLogoScale } from "../clientLogo";
import { RxChevronLeft, RxChevronRight } from "react-icons/rx";

type Testimonial = { quote: string; logo?: { src: string; alt?: string; scale?: ClientLogoScale; className?: string }; logoText?: string; avatar: { src: string; alt?: string }; name: string; position: string };
export const testimonialCaseStudies: Record<string, string> = {
  "Lakshita Chhikara": "next-dimension", "Karim Zitouni": "elevate",
  "Pavel Bulkiewicz": "medihuanna", "Darla Powell": "wingnut",
  "Alan Rudt": "brevidee", "Chris Nixon": "airport-executive",
  "Lucas Berman": "fox-berman", "Jane de Abreu": "sweetgrass",
};

export const TestimonialPosition = ({ name, position }: { name: string; position: string }) => {
  const slug = testimonialCaseStudies[name];
  if (!slug) return <p className="leading-tight text-brand-primary">{position}</p>;
  const comma = position.lastIndexOf(", ");
  const prefix = comma < 0 ? "" : position.slice(0, comma + 2);
  const company = comma < 0 ? position : position.slice(comma + 2);
  return <p className="leading-tight text-brand-primary">{prefix}<a href={`/work/${slug}`} className="underline underline-offset-4">{company}</a></p>;
};
type Props = React.ComponentPropsWithoutRef<"section"> & { heading?: string; description?: string; testimonials?: Testimonial[] };
export type Testimonial9Props = Props;

export const TestimonialCarouselArrow = ({ direction, onClick, label }: { direction: "previous" | "next"; onClick?: () => void; label?: string }) => <button type="button" aria-label={label ?? `${direction === "previous" ? "Previous" : "Next"} slide`} onClick={onClick} className="testimonial-carousel-button static inline-flex size-12 -translate-y-0 items-center justify-center"><span aria-hidden="true" className="flex items-center justify-center">{direction === "previous" ? <RxChevronLeft className="size-6" /> : <RxChevronRight className="size-6" />}</span></button>;

export const Testimonial32 = (props: Props) => {
  const { heading, description, testimonials } = { ...Testimonial32Defaults, ...props };
  const { setApi, containerProps } = useTestimonialAutoplay();

  return (
    <section {...props} id="testimonials" className="testimonial-section overflow-hidden px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mb-12 w-full max-w-lg md:mb-18 lg:mb-20"><p className="mb-3 font-mono font-normal uppercase tracking-wide text-sm text-brand-primary md:mb-4">Testimonials</p><h2 className="mb-5 md:mb-6">{heading}</h2>{description && <p className="md:text-md">{description}</p>}</div>
        <div {...containerProps}>
        <Carousel setApi={setApi} opts={{ loop: true, align: "start" }} className="overflow-hidden">
          <div className="relative pb-12 md:pb-16">
            <CarouselContent className="ml-0 items-stretch">{testimonials.map((testimonial, index) => <CarouselItem key={index} className="self-stretch pl-0 md:basis-full lg:basis-1/3 lg:pr-16"><TestimonialCard testimonial={testimonial} /></CarouselItem>)}</CarouselContent>
            <div className="mt-8 flex items-center justify-between md:mt-12">
              <a href="https://www.linkedin.com/in/ebaqdesign/details/recommendations/?detailScreenTabIndex=0" target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">Verified on LinkedIn</a>
              <div className="flex items-end justify-end gap-2 md:gap-4"><CarouselPrevious className="testimonial-carousel-button static right-0 top-0 size-12 -translate-y-0" /><CarouselNext className="testimonial-carousel-button static right-0 top-0 size-12 -translate-y-0" /></div>
            </div>
          </div>
        </Carousel>
        </div>
      </div>
    </section>
  );
};

const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => (
  <div className="mx-auto flex h-full max-w-lg flex-col justify-start">
    <blockquote title={testimonial.quote} className="testimonial-quote line-clamp-5">{testimonial.quote}</blockquote>
    <div className="mt-6 flex w-full flex-col md:mt-8 md:gap-4">
      <div className="mb-4 md:mb-0"><img loading="lazy" decoding="async" src={testimonial.avatar.src} alt={testimonial.avatar.alt ?? ""} className="size-14 min-h-14 min-w-14 rounded-full object-cover" /></div>
      <div className="mb-3 md:mb-0"><p className="font-semibold leading-tight">{testimonial.name}</p><TestimonialPosition name={testimonial.name} position={testimonial.position} /></div>
      {testimonial.logo && <div><img loading="lazy" decoding="async" src={testimonial.logo.src} alt={testimonial.logo.alt ?? ""} className={`${clientLogoClass(testimonial.logo.scale)} ${testimonial.logo.className ?? ""}`.trim()} /></div>}
      {!testimonial.logo && testimonial.logoText && <p className="font-heading text-2xl font-semibold uppercase leading-none">{testimonial.logoText}</p>}
    </div>
  </div>
);

export const Testimonial32Defaults: { heading: string; description: string; testimonials: Testimonial[] } = { heading: "What my clients say", description: "", testimonials: ([
  { quote: '"Arek worked with us on the complete redesign of the NextDimension AI visual identity and website. He was thoughtful, responsive, and patient throughout the process, from exploring the logo direction to refining the website’s content, design, and functionality. What stood out most was his ability to clearly explain and defend his creative vision while still listening to our feedback. We are both convinced by the final direction and very happy with the result."', logo: { src: "/client-logos/nextdim-wordmark.svg", alt: "NextDimension AI", scale: 90 }, avatar: { src: "/testimonials/lakshita-chhikara.webp", alt: "Lakshita Chhikara" }, name: "Lakshita Chhikara", position: "Co-Founder, NextDimension AI" },
  { quote: '"Arek did an outstanding job on our full brand redesign. From understanding our vision, to crafting the direction, to executing with speed, he nailed it from the beginning. We absolutely love all of it. What stood out most was how quickly he understood exactly what we were looking for. He was creative, came back with ideas that felt modern and genuinely good, and landed on something that fit our brand perfectly. He made himself available throughout the process and kept things moving fast without cutting corners on quality. Working with him was easy from start to finish. I’d recommend him to anyone looking for a designer who gets it and delivers. Thanks, Arek."', logo: { src: "/client-logos/elevate-wordmark.svg", alt: "Elevate", scale: 80 }, avatar: { src: "/testimonials/karim-zitouni.webp", alt: "Karim Zitouni" }, name: "Karim Zitouni", position: "Co-Founder, Elevate" },
  { quote: '"Working with Arek was an awesome experience. He is so creative and fast and talented in so many tech areas. He has great ideas and gave honest feedback to my ideas. Final website was incredible. Very impressive. I will be using him for everything going forward."', logo: { src: "/client-logos/brand-makers-logo-black.svg", alt: "Brand Makers", className: "testimonial-logo--brand-makers" }, avatar: { src: "/testimonials/james-greaves.webp", alt: "James Greaves" }, name: "James Greaves", position: "CEO, Brand Makers" },
  { quote: '"Arek successfully translated a myriad of different ideas into a cohesive brand image. He was professional, patient and went above and beyond to ensure the project was completed successfully. His work reflects a real passion and dedication for design. Arek worked collaboratively with me and provided just the right guidance and direction I was looking for. After doing a great job on the first project, I quickly hired him for a second, and third! I would happily recommend his services to anyone looking for top quality design work. Feel free to reach out to me with any questions regarding my client experience."', avatar: { src: "/testimonials/akshay-ramanathan.webp", alt: "Akshay Ramanathan" }, name: "Akshay Ramanathan", position: "Revenue Operations & GTM Systems" },
  { quote: '"After several failures of using Fiverr and 99designs to handle our rebranding project, we finally found Arek and Ebaq Design who nailed it at first. There was no time wasted, Arek was very organized and methodical about his approach from the start."', logo: { src: "/client-logos/medihuanna-wordmark-black.svg", alt: "Medihuanna", scale: 90 }, avatar: { src: "/images/site/testimonial32/1707340907658.webp", alt: "Pavel Bulkiewicz" }, name: "Pavel Bulkiewicz", position: "Founder, Medihuanna" },
  { quote: '"We had a terrific experience working with Arek on our logos and pitch deck. Highly recommended!"', logo: { src: "/client-logos/wingnut-logo-black.svg", alt: "Wingnut Social", scale: 105 }, avatar: { src: "/images/site/testimonial32/darla-powell.webp", alt: "Darla Powell" }, name: "Darla Powell", position: "Founder, Wingnut Social" },
  { quote: '"I liked the overall approach Arek brings on the table. To the point. Focused on the end result. Detailed workshop, to bring out the desired outcome. And most importantly, he has so much clarity on the subject, and he guided me so well, to reach a conclusion on how the brand should be perceived and portrayed as."', logo: { src: "/client-logos/ami-logo-black.svg", alt: "AMI", scale: 110 }, avatar: { src: "/images/site/testimonial32/dhruv-patel.webp", alt: "Dhruv Patel" }, name: "Dhruv Patel", position: "Founder, AMI" },
  { quote: '"After struggling to build our website on Squarespace and wasting valuable time with underwhelming designers on Upwork, we finally discovered Arek at Ebaqdesign—and what a game-changer that was. From the very start, he understood our vision, took control of the process, and delivered a brand transformation that exceeded all our expectations. The results were beyond anything we could have imagined!"', logo: { src: "/client-logos/brevidee-logo.svg", alt: "Brevidee", scale: 80 }, avatar: { src: "/images/site/testimonial32/unnamed.webp", alt: "Alan Rudt" }, name: "Alan Rudt", position: "Brevidee" },
  { quote: '"Arek is a branding expert with extensive experience in graphic design, logos, and web design. We have collaborated with him on several rebranding projects. I highly recommend him."', logo: { src: "/client-logos/airport-executive-logo.svg", alt: "Airport Executive" }, avatar: { src: "/images/site/testimonial32/1732141495505.webp", alt: "Chris Nixon" }, name: "Chris Nixon", position: "Founder, Airport Executive" },
  { quote: '"Excellent work! Fast, reliable and look and feel matched beyond our expectations."', logo: { src: "/client-logos/foxberman-wordmark.svg", alt: "FOX BERMAN", scale: 50 }, avatar: { src: "/testimonials/lucas.webp", alt: "Lucas Berman" }, name: "Lucas Berman", position: "Partner, FOX BERMAN" },
  { quote: '"Arek is a magic visionary with sharp attention to detail."', logo: { src: "/client-logos/sweetgrass-logo-black.svg", alt: "SweetGrass", className: "testimonial-logo--sweetgrass" }, avatar: { src: "/images/site/testimonial32/jane.webp", alt: "Jane de Abreu" }, name: "Jane de Abreu", position: "Founder, SweetGrass" },
] satisfies Testimonial[]).sort((a, b) => a.quote.length - b.quote.length) };
