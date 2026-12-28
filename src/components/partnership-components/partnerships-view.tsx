"use client";

import { CtaBanner } from "@/components/cta-banner";
import { RevealPhoto } from "@/components/motion/reveal-photo";
import { NumberedList } from "@/components/numbered-list";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { GROWTH_STRATEGY, PARTNER_TYPES } from "@/lib/farm-content";

export function PartnershipsView() {
  return (
    <>
      <PageHero
        label="Partnerships"
        title="Partnerships and *investment.*"
        description="Tossy Farms recognises the importance of strategic partnerships and investment in developing a sustainable and commercially successful agricultural enterprise."
        image={{
          src: "/farm/pigs-outdoor-pen-3.jpeg",
          alt: "Pigs in the outdoor pen at Tossy Farms",
          caption: "The piggery's outdoor pens",
        }}
      />

      <section className="px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                index="01"
                label="Who we work with"
                title="We welcome *partnerships and collaboration.*"
              />
            </div>
          </div>
          <NumberedList items={PARTNER_TYPES} className="lg:col-span-7" />
        </div>
      </section>

      <section className="bg-sand/50 px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <RevealPhoto
              src="/farm/pigs-pair-sunlit.jpeg"
              alt="Two pigs in a sunlit pen at Tossy Farms"
              caption="Two pigs in a sunlit pen"
              sizes="(min-width: 1024px) 480px, 100vw"
              className="aspect-4/5"
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeading
              index="02"
              label="Where we're going"
              title="Our long-term *growth strategy.*"
              description="Building a viable agribusiness that creates value and delivers sustainable returns to shareholders."
            />
            <ol className="mt-12">
              {GROWTH_STRATEGY.map((step, index) => (
                <li
                  key={step}
                  data-aos="fade-up"
                  data-aos-delay={index * 80}
                  className="flex items-baseline gap-6 border-t border-ink/15 py-6 last:border-b"
                >
                  <span className="font-serif text-4xl leading-none text-brand-700 italic">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-2xl leading-snug text-ink">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Let's grow *together.*"
        description="Investors, institutions, corporates, buyers and cooperatives: talk to us about partnership and investment opportunities at Tossy Farms."
        primary={{ label: "Discuss a partnership", href: "/contact" }}
        secondary={{ label: "About Tossy Farms", href: "/about" }}
      />
    </>
  );
}
