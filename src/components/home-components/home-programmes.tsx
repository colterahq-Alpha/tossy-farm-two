import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { FarmPhoto } from "@/components/farm-photo";
import { SectionHeading } from "@/components/section-heading";

const PROGRAMMES = [
  {
    href: "/training",
    title: "Learn practical agribusiness on a working farm",
    text: "Practical agricultural training and capacity-building programmes for aspiring agripreneurs, existing farmers, young people, corporate organisations and cooperatives.",
    cta: "Explore training",
    image: { src: "/farm/weaners-group-2.jpeg", alt: "Weaners in their pen at Tossy Farms" },
  },
  {
    href: "/partnerships",
    title: "Invest in sustainable food production",
    text: "We welcome partnerships and collaboration with investors, development institutions, corporate organisations, processors, distributors, farmers and cooperatives.",
    cta: "Partner with us",
    image: { src: "/farm/pig-house-exterior-2.jpeg", alt: "The covered pig house at Tossy Farms" },
  },
];

export function HomeProgrammes() {
  return (
    <section className="px-4 pt-20 sm:px-6 sm:pt-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="Training, partnerships and growth." />

        <div className="mt-10 grid grid-cols-1 gap-3 sm:mt-14 sm:gap-4 md:grid-cols-2">
          {PROGRAMMES.map((item, index) => (
            <article key={item.href} data-aos="fade-up" data-aos-delay={index * 100} className="flex">
              <Link
                href={item.href}
                className="group relative flex min-h-[32rem] w-full cursor-pointer flex-col justify-end overflow-hidden rounded-3xl p-6 text-white sm:min-h-[38rem] sm:p-9"
              >
                <FarmPhoto
                  src={item.image.src}
                  alt={item.image.alt}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="absolute inset-0 transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                />
                <span aria-hidden className="absolute inset-0 bg-black/55" />
                <h3 className="relative max-w-md text-3xl leading-none text-balance lg:text-[2.75rem]">{item.title}</h3>
                <p className="relative mt-4 max-w-lg text-lg leading-relaxed text-white/90">{item.text}</p>
                <span className="relative mt-7 flex items-center gap-3 text-lg font-semibold">
                  <span className="flex size-12 items-center justify-center rounded-full bg-lime-500 text-brand-950">
                    <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                  {item.cta}
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
