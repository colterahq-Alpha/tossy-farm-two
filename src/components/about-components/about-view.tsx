"use client";

import { AosInit } from "@/components/aos-init";
import { CtaBanner } from "@/components/cta-banner";
import { ScalePhoto } from "@/components/motion/scale-photo";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { WhyChooseSection } from "@/components/why-choose-section";
import { SITE } from "@/lib/farm-content";
import { cn } from "@/lib/utils";

const VISION_MISSION = [
  {
    label: "Our vision",
    text: "A future where every family has access to healthy, locally grown food and where sustainable farming practices restore and preserve the land for generations to come.",
    footnote: SITE.motto,
    tone: "bg-brand-700 text-white",
  },
  {
    label: "Our mission",
    text: "To nourish our communities with fresh, nutritious and responsibly produced food while farming in harmony with nature, promoting sustainable agricultural practices, empowering people and creating lasting value for our shareholders and stakeholders.",
    footnote: null,
    tone: "bg-brand-100 text-brand-950",
  },
];

export function AboutView() {
  return (
    <>
      <AosInit />
      <PageHero
        label="About"
        title="Farmers as stewards of the earth."
        description="Tossy Farms is a diversified, integrated agribusiness enterprise committed to quality food production, sustainable agriculture, food security and community empowerment."
        image={{ src: "/farm/sow-in-pig-house.jpeg", alt: "A sow inside the covered pig house at Tossy Farms" }}
      />

      <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading title="Good food starts with good soil." />
            <p data-aos="fade-up" className="mt-7 text-2xl leading-snug font-semibold text-brand-700 sm:text-3xl">
              We believe that good food starts with good soil and a deep respect for nature.
            </p>
            <div className="mt-7 max-w-2xl space-y-5 text-lg leading-relaxed text-ink/70">
              <p data-aos="fade-up">
                Rooted in our community, we are dedicated to producing fresh, nutritious and responsibly sourced food
                while promoting farming practices that preserve the land for future generations.
              </p>
              <p data-aos="fade-up">
                We see farmers as stewards of the earth. From planting the first seed to harvesting our crops, and from
                raising livestock to delivering our products, every stage of our operations is guided by a commitment
                to quality, responsible production and sustainable agricultural development.
              </p>
              <p data-aos="fade-up">
                Managed by experienced agricultural professionals and dedicated farm personnel, Tossy Farms combines
                practical farming expertise, locally engineered solutions and efficient production processes to create
                value across the agricultural value chain.
              </p>
              <p data-aos="fade-up">
                Whether you are looking for fresh farm produce, quality livestock, healthy protein sources, agricultural
                training or opportunities to invest in agriculture, Tossy Farms is your trusted partner.
              </p>
            </div>
          </div>
          <ScalePhoto
            src="/farm/weaners-group-1.jpeg"
            alt="Weaners in their pen at Tossy Farms"
            sizes="(min-width: 1024px) 520px, 100vw"
            className="relative aspect-4/5 rounded-3xl lg:col-span-5 lg:aspect-auto"
          />
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-2">
          {VISION_MISSION.map((item, index) => (
            <article
              key={item.label}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className={cn("flex flex-col justify-between gap-12 rounded-3xl p-6 sm:p-10 lg:min-h-[30rem]", item.tone)}
            >
              <h2 className="text-4xl leading-none sm:text-5xl">{item.label}</h2>
              <div>
                <p className="text-xl leading-snug font-medium text-pretty sm:text-2xl">{item.text}</p>
                {item.footnote && <p className="mt-6 text-lg font-semibold text-lime-300">{item.footnote}</p>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <WhyChooseSection />

      <section className="px-2 pb-2 sm:px-3 sm:pb-3">
        <div className="rounded-3xl bg-brand-950 py-16 text-white sm:py-24">
          <div className="mx-auto grid max-w-page grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
            <div className="lg:col-span-7">
              <SectionHeading tone="dark" title="More than food production." />
              <p data-aos="fade-up" className="mt-8 text-2xl leading-snug font-semibold text-lime-400 sm:text-3xl">
                Agriculture is an opportunity to create wealth, provide employment, strengthen food security, empower
                communities and preserve natural resources.
              </p>
              <p data-aos="fade-up" className="mt-8 max-w-2xl text-lg leading-relaxed text-white/80">
                At Tossy Farms, we are committed to building a professionally managed, commercially sustainable and
                diversified agribusiness enterprise that nourishes people, creates opportunities and contributes
                meaningfully to agricultural development.
              </p>
              <p data-aos="fade-up" className="mt-8 text-lg font-semibold">
                {SITE.tagline} {SITE.strapline}.
              </p>
            </div>
            <ScalePhoto
              src="/farm/pigs-outdoor-pen-3.jpeg"
              alt="Pigs in the outdoor pen at Tossy Farms"
              sizes="(min-width: 1024px) 520px, 100vw"
              className="relative aspect-4/3 rounded-3xl lg:col-span-5 lg:aspect-auto"
            />
          </div>
        </div>
      </section>

      <CtaBanner
        title="Become part of our growing community."
        description="Explore our agricultural operations, discover our products, or talk to us about training, partnerships and investment."
        primary={{ label: "Visit the farm", href: "/contact" }}
        secondary={{ label: "Explore our products", href: "/products" }}
      />
    </>
  );
}
