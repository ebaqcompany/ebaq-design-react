import type { ReactNode } from "react";
import type { ButtonProps } from "./ui";
import { BiCheck } from "react-icons/bi";
import { AvailableButton } from "./AvailableButton";
import { TextLink } from "./TextLink";

type PricingPlan = { planName: string; planDescription: string; originalPrice?: string; monthlyPrice: string; yearlyPrice: string; period: string; alternateLabel: string; features: string[]; button: ButtonProps };
type Props = { tagline: string; heading: string; description: ReactNode; pricingPlans: PricingPlan[] };
export type Pricing8Props = React.ComponentPropsWithoutRef<"section"> & Partial<Props> & { surface?: "light" | "dark" | "white"; headingLevel?: "h1" | "h2"; bookingHref?: string };

export const Pricing8 = (props: Pricing8Props) => {
  const { tagline, heading, description, pricingPlans, surface = "light", headingLevel: Heading = "h2", bookingHref, ...sectionProps } = { ...Pricing8Defaults, ...props };
  return (
    <section {...sectionProps} id="pricing" className={`${surface === "dark" ? "bg-black text-white" : surface === "white" ? "bg-white" : "bg-surface-muted"} px-[5%] py-16 md:py-24 lg:py-28`}>
      <div className="container max-w-xl">
        <div className="mx-auto mb-12 max-w-lg text-center md:mb-18 lg:mb-20">
          <p className="mb-3 font-mono font-normal uppercase tracking-wide text-sm text-brand-primary md:mb-4">{tagline}</p>
          <Heading className="text-balance">{heading}</Heading>
          {description && <p className="mt-5 md:mt-6 md:text-md">{description}</p>}
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))] gap-8">
          {pricingPlans.map((plan, index) => <PricingPlan key={index} plan={plan} lightBlue={surface === "white"} bookingHref={bookingHref} />)}
        </div>
        <p className="mt-6 text-center text-sm opacity-80">*Book me exclusively for one week: 40 hours at an effective $100/hour, focused on your project. For larger projects, book four weeks and save $1,000.</p>
      </div>
    </section>
  );
};

const PricingPlan = ({ plan, lightBlue, bookingHref }: { plan: PricingPlan; lightBlue: boolean; bookingHref?: string }) => (
  <div className={`${lightBlue ? "bg-brand-light border-brand-primary/50" : "pricing-textured-surface border-black/20"} rounded-xl border text-black flex h-full flex-col justify-between px-6 py-8 md:p-8`}>
    <div>
      <h3 className={`mb-2 font-mono text-sm font-normal uppercase tracking-wide ${lightBlue ? "text-black" : "text-brand-primary"}`}>{plan.planName}</h3>
      {plan.planDescription && <p className="mt-2 text-black/60">{plan.planDescription}</p>}
      <h4 className="my-2 pricing-amount"><span className="pricing-number">{plan.monthlyPrice}</span></h4>
      <p>{plan.alternateLabel}</p>
      <h5 className="heading-h6 mb-4 mt-6">{plan.period === "/week" ? "Example weekly scope" : "Example monthly scope"}</h5>
      <div className="mb-8 grid grid-cols-1 gap-y-4 py-2">{plan.features.map((feature, index) => <div key={index} className="flex self-start"><div className="mr-4 flex-none self-start"><BiCheck className="size-6 text-brand-primary" /></div><p>{feature}</p></div>)}</div>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-4">
      {plan.period === "/week" && <TextLink href="/brand-sprint">Brand Sprints</TextLink>}
      {plan.period === "/month" && <TextLink href="/design-monthly">Design Monthly</TextLink>}
      <AvailableButton pricing className="ml-auto" href={bookingHref} />
    </div>
  </div>
);

export const Pricing8Defaults: Props = {
  tagline: "Pricing",
  heading: "One flat weekly rate. Guaranteed deliverables.",
  description: "A complete brand identity in one week for $4,000. Work directly with me, with scope agreed upfront and revisions included.",
  pricingPlans: [
    { planName: "Weekly", planDescription: "", monthlyPrice: "$4,000", yearlyPrice: "$15,000", period: "/week", alternateLabel: "Brand identity or rebrand delivered in one week, guaranteed.", features: ["Custom Logo Design", "Logo Animation", "Color Palette", "Typography", "Custom visuals (icons, etc.)", "Brand Guidelines", "Hero design", "Social Media Graphics"], button: { title: "Book a Call" } },
    { planName: "Monthly", planDescription: "", monthlyPrice: "$15,000", yearlyPrice: "$4,000", period: "/month", alternateLabel: "Four weeks. Save $1,000 compared to four weekly bookings.", features: ["Everything as in weekly", "Brand Strategy", "Messaging", "Pitch Decks", "Figma Web Design", "Framer/Webflow Dev.", "Motion Graphics", "Web Development"], button: { title: "Book a Call" } },
  ],
};
