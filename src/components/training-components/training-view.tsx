"use client";

import { AosInit } from "@/components/aos-init";
import { CtaBanner } from "@/components/cta-banner";
import { FeatureTile } from "@/components/feature-tile";
import { ScalePhoto } from "@/components/motion/scale-photo";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { TRAINING_AUDIENCES } from "@/lib/farm-content";

export function TrainingView() {
  return (
    <>
      <AosInit />
      <PageHero
        label="Training"
        title="Agricultural training and empowerment."
        description="At Tossy Farms, we believe that agriculture is a powerful vehicle for economic empowerment and community development."
        image={{ src: "/farm/pigs-outdoor-pen-2.jpeg", alt: "Pigs in the outdoor pen at Tossy Farms" }}
      />

      <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Practical training and capacity-building."
            description="We provide practical agricultural training and capacity-building programmes for:"
          />
          {/* Five audiences: three across, then two wider */}
          <ul className="mt-10 grid grid-cols-1 gap-3 sm:mt-14 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6">
            {TRAINING_AUDIENCES.map((item, index) => (
              <FeatureTile
                key={item.title}
                item={item}
                delay={(index % 3) * 70}
                className={index < 3 ? "lg:col-span-2" : "sm:last:col-span-2 lg:col-span-3 lg:last:col-span-3"}
              />
            ))}
          </ul>
        </div>
      </section>

      <section className="px-2 pb-2 sm:px-3 sm:pb-3">
        <div className="relative overflow-hidden rounded-3xl text-white">
          <ScalePhoto
            src="/farm/pig-house-exterior-1.jpeg"
            alt="The covered pig house at Tossy Farms"
            sizes="100vw"
            className="absolute inset-0"
          />
          <div aria-hidden className="absolute inset-0 bg-black/60" />
          <div className="relative mx-auto flex min-h-[36rem] max-w-page flex-col justify-end px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <h2 data-aos="fade-up" className="max-w-4xl text-4xl leading-none text-balance sm:text-6xl lg:text-7xl">
              From learning to a working venture.
            </h2>
            <p data-aos="fade-up" data-aos-delay="80" className="mt-6 max-w-2xl text-xl leading-relaxed sm:text-2xl">
              Our objective is to equip participants with the practical knowledge and skills required to establish,
              manage and grow sustainable agricultural ventures.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Start or grow your agricultural venture."
        description="Tell us about yourself, your group or your organisation, and we will get back to you about our training programmes."
        primary={{ label: "Enquire about training", href: "/contact" }}
        secondary={{ label: "See what we farm", href: "/products" }}
      />
    </>
  );
}
