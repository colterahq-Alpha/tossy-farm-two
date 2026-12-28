"use client";

import { CtaBanner } from "@/components/cta-banner";
import { RevealPhoto } from "@/components/motion/reveal-photo";
import { RevealText } from "@/components/motion/reveal-text";
import { NumberedList } from "@/components/numbered-list";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { TRAINING_AUDIENCES } from "@/lib/farm-content";

export function TrainingView() {
  return (
    <>
      <PageHero
        label="Training"
        title="Agricultural training *and empowerment.*"
        description="At Tossy Farms, we believe that agriculture is a powerful vehicle for economic empowerment and community development."
        image={{
          src: "/farm/weaners-group-1.jpeg",
          alt: "Weaners in their pen at Tossy Farms",
          caption: "Weaners at the piggery",
        }}
      />

      <section className="px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                index="01"
                label="Who it's for"
                title="Practical training and *capacity-building.*"
                description="We provide practical agricultural training and capacity-building programmes for:"
              />
            </div>
          </div>
          <NumberedList items={TRAINING_AUDIENCES} className="lg:col-span-7" />
        </div>
      </section>

      <section className="bg-brand-900 px-4 py-28 text-cream sm:px-6 sm:py-36 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <SectionHeading tone="dark" index="02" label="Our objective" title="From learning *to a working venture.*" />
            <RevealText
              text="Our objective is to equip participants with the *practical knowledge and skills* required to establish, manage and grow sustainable agricultural ventures."
              accentClassName="text-lime-400"
              className="mt-12 font-serif text-3xl leading-[1.2] sm:text-4xl lg:text-5xl"
            />
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <RevealPhoto
              src="/farm/pig-house-exterior-2.jpeg"
              alt="The covered pig house at Tossy Farms"
              caption="The covered pig house"
              sizes="(min-width: 1024px) 400px, 100vw"
              className="aspect-4/5"
            />
          </div>
        </div>
      </section>

      <CtaBanner
        title="Start or grow your *agricultural venture.*"
        description="Tell us about yourself, your group or your organisation, and we will get back to you about our training programmes."
        primary={{ label: "Enquire about training", href: "/contact" }}
        secondary={{ label: "See what we farm", href: "/products" }}
      />
    </>
  );
}
