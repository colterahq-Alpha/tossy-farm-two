"use client";

import { AosInit } from "@/components/aos-init";
import { CtaBanner } from "@/components/cta-banner";
import { FeatureTile } from "@/components/feature-tile";
import { ScalePhoto } from "@/components/motion/scale-photo";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { GROWTH_STRATEGY, PARTNER_TYPES } from "@/lib/farm-content";
import { cn } from "@/lib/utils";

// Bars grow wider and brighter with each step of the strategy
const GROWTH_BARS = [
  "sm:w-[70%] bg-brand-950 text-white",
  "sm:w-[80%] bg-brand-800 text-white",
  "sm:w-[90%] bg-brand-600 text-white",
  "bg-lime-500 text-brand-950",
];

export function PartnershipsView() {
  return (
    <>
      <AosInit />
      <PageHero
        label="Partnerships"
        title="Partnerships and investment."
        description="Tossy Farms recognises the importance of strategic partnerships and investment in developing a sustainable and commercially successful agricultural enterprise."
        image={{ src: "/farm/pigs-outdoor-pen-3.jpeg", alt: "Pigs in the outdoor pen at Tossy Farms" }}
      />

      <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="We welcome partnerships and collaboration." />
          <ul className="mt-10 grid grid-cols-1 gap-3 sm:mt-14 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {PARTNER_TYPES.map((item, index) => (
              <FeatureTile key={item.title} item={item} delay={(index % 3) * 70} />
            ))}
          </ul>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <ScalePhoto
            src="/farm/weaners-group-2.jpeg"
            alt="Weaners in their pen at Tossy Farms"
            sizes="(min-width: 1024px) 520px, 100vw"
            className="relative aspect-4/3 rounded-3xl lg:col-span-5 lg:aspect-auto"
          />
          <div className="lg:col-span-7">
            <SectionHeading
              title="Our long-term growth strategy."
              description="Building a viable agribusiness that creates value and delivers sustainable returns to shareholders."
            />
            <ol className="mt-10 space-y-3">
              {GROWTH_STRATEGY.map((step, index) => (
                <li
                  key={step}
                  data-aos="fade-right"
                  data-aos-delay={index * 90}
                  className={cn(
                    "flex min-h-24 items-center rounded-3xl px-6 py-5 text-xl leading-snug font-semibold sm:px-8 sm:text-2xl",
                    GROWTH_BARS[index],
                  )}
                >
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Let's grow together."
        description="Investors, institutions, corporates, buyers and cooperatives: talk to us about partnership and investment opportunities at Tossy Farms."
        primary={{ label: "Discuss a partnership", href: "/contact" }}
        secondary={{ label: "About Tossy Farms", href: "/about" }}
      />
    </>
  );
}
