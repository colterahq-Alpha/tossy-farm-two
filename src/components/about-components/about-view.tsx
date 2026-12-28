"use client";

import { CtaBanner } from "@/components/cta-banner";
import { RevealPhoto } from "@/components/motion/reveal-photo";
import { RevealText } from "@/components/motion/reveal-text";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { WhyChooseSection } from "@/components/why-choose-section";
import { SITE } from "@/lib/farm-content";

const VISION_MISSION = [
  {
    label: "Our vision",
    text: "A future where every family has access to healthy, locally grown food and where sustainable farming practices restore and preserve the land for generations to come.",
    footnote: SITE.motto,
  },
  {
    label: "Our mission",
    text: "To nourish our communities with fresh, nutritious and responsibly produced food while farming in harmony with nature, promoting sustainable agricultural practices, empowering people and creating lasting value for our shareholders and stakeholders.",
    footnote: null,
  },
];

export function AboutView() {
  return (
    <>
      <PageHero
        label="About"
        title="Farmers as *stewards of the earth.*"
        description="Tossy Farms is a diversified, integrated agribusiness enterprise committed to quality food production, sustainable agriculture, food security and community empowerment."
        image={{
          src: "/farm/sow-in-pig-house.jpeg",
          alt: "A sow inside the covered pig house at Tossy Farms",
          caption: "Inside the covered pig house",
        }}
      />

      <section className="px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading index="01" label="Who we are" title="Good food starts with *good soil.*" />
              <div className="mt-12 hidden lg:block">
                <RevealPhoto
                  src="/farm/sow-with-piglets-2.jpeg"
                  alt="A sow with her piglets at Tossy Farms"
                  caption="A sow with her piglets"
                  sizes="420px"
                  className="aspect-4/5 w-4/5"
                />
              </div>
            </div>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-ink/70 lg:col-span-6 lg:col-start-7 lg:pt-24">
            <p data-aos="fade-up" className="font-serif text-2xl leading-snug text-ink sm:text-3xl">
              We believe that good food starts with good soil and a deep respect for nature.
            </p>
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
      </section>

      <section className="bg-sand/50 px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading index="02" label="Vision and mission" title="What we're *working towards.*" />
          <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
            {VISION_MISSION.map((item, index) => (
              <article key={item.label} data-aos="fade-up" data-aos-delay={index * 120} className="border-t border-ink/20 pt-8">
                <h3 className="font-sans text-xs font-semibold tracking-[0.18em] text-brand-700 uppercase">
                  {item.label}
                </h3>
                <p className="mt-6 font-serif text-2xl leading-snug text-ink sm:text-3xl">{item.text}</p>
                {item.footnote && <p className="mt-8 font-serif text-lg text-brand-700 italic">{item.footnote}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseSection index="03" />

      <section className="bg-brand-900 px-4 py-28 text-cream sm:px-6 sm:py-36 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <SectionHeading tone="dark" index="04" label="Our commitment" title="More than *food production.*" />
          <RevealText
            text="Agriculture is an opportunity to create wealth, provide employment, strengthen food security, *empower communities* and preserve natural resources."
            accentClassName="text-lime-400"
            className="mt-12 font-serif text-3xl leading-[1.2] sm:text-5xl"
          />
          <p data-aos="fade-up" className="mt-10 max-w-2xl text-base leading-relaxed text-cream/70 sm:text-lg">
            At Tossy Farms, we are committed to building a professionally managed, commercially sustainable and
            diversified agribusiness enterprise that nourishes people, creates opportunities and contributes
            meaningfully to agricultural development.
          </p>
          <p data-aos="fade-up" className="mt-10 font-serif text-xl text-lime-400 italic">
            {SITE.tagline} {SITE.strapline}.
          </p>
        </div>
      </section>

      <CtaBanner
        title="Become part of our *growing community.*"
        description="Explore our agricultural operations, discover our products, or talk to us about training, partnerships and investment."
        primary={{ label: "Visit the farm", href: "/contact" }}
        secondary={{ label: "Explore our products", href: "/products" }}
      />
    </>
  );
}
