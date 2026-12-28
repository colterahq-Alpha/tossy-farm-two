import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { RevealPhoto } from "@/components/motion/reveal-photo";
import { SectionHeading } from "@/components/section-heading";

const PROGRAMMES = [
  {
    href: "/training",
    label: "Agricultural training and empowerment",
    title: "Learn practical agribusiness on a working farm",
    text: "Practical agricultural training and capacity-building programmes for aspiring agripreneurs, existing farmers, young people, corporate organisations and cooperatives.",
    cta: "Explore training",
    image: { src: "/farm/weaners-group-1.jpeg", alt: "Weaners in their pen at Tossy Farms", caption: "Weaners at the piggery" },
  },
  {
    href: "/partnerships",
    label: "Partnerships and investment",
    title: "Invest in sustainable food production",
    text: "We welcome partnerships and collaboration with investors, development institutions, corporate organisations, processors, distributors, farmers and cooperatives.",
    cta: "Partner with us",
    image: { src: "/farm/pig-house-exterior-1.jpeg", alt: "The covered pig house at Tossy Farms", caption: "The covered pig house" },
  },
];

export function HomeProgrammes() {
  return (
    <section className="px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="05" label="Beyond the farm gate" title="Training, partnerships *and growth.*" />

        <div className="mt-16 grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-10 lg:gap-16">
          {PROGRAMMES.map((item, index) => (
            <article key={item.href} className={index == 1 ? "md:mt-24" : undefined}>
              <RevealPhoto
                src={item.image.src}
                alt={item.image.alt}
                caption={item.image.caption}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="aspect-4/3"
              />
              <p data-aos="fade-up" className="mt-8 text-xs font-semibold tracking-[0.18em] text-brand-700 uppercase">
                {item.label}
              </p>
              <h3 data-aos="fade-up" className="mt-3 text-3xl leading-tight text-ink sm:text-4xl">
                {item.title}
              </h3>
              <p data-aos="fade-up" className="mt-4 max-w-lg text-base leading-relaxed text-ink/65">
                {item.text}
              </p>
              <Link
                href={item.href}
                data-aos="fade-up"
                className="group mt-7 inline-flex cursor-pointer items-center gap-2 border-b border-ink pb-1 text-sm font-semibold text-ink"
              >
                {item.cta}
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
