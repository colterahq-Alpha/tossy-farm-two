import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { RevealPhoto } from "@/components/motion/reveal-photo";
import { RevealText } from "@/components/motion/reveal-text";
import { SectionHeading } from "@/components/section-heading";

const COMMITMENTS = ["Quality food production", "Sustainable agriculture", "Food security", "Community empowerment"];

export function HomeAbout() {
  return (
    <section className="px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading index="01" label="Who we are" title="Rooted in our *community.*" className="lg:max-w-xs" />
          </div>
          <div className="lg:col-span-8">
            <RevealText
              text="We believe that *good food starts with good soil* and a deep respect for nature. We see farmers as stewards of the earth."
              className="font-serif text-3xl leading-[1.18] text-ink sm:text-4xl lg:text-[2.9rem]"
            />
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-12 lg:mt-28 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <RevealPhoto
              src="/farm/sow-nursing-piglets.jpeg"
              alt="A sow nursing her piglets at Tossy Farms"
              caption="A sow nursing her piglets at the piggery"
              sizes="(min-width: 1024px) 500px, 100vw"
              className="aspect-4/5"
            />
          </div>

          <div className="flex flex-col justify-end lg:col-span-6 lg:col-start-7">
            <p data-aos="fade-up" className="text-base leading-relaxed text-ink/70 sm:text-lg">
              Tossy Farms is a diversified, integrated agribusiness enterprise. Rooted in our community, we are
              dedicated to producing fresh, nutritious and responsibly sourced food while promoting farming practices
              that preserve the land for future generations.
            </p>
            <p data-aos="fade-up" className="mt-5 text-base leading-relaxed text-ink/70 sm:text-lg">
              Managed by experienced agricultural professionals and dedicated farm personnel, we combine practical
              farming expertise, locally engineered solutions and efficient production processes to create value
              across the agricultural value chain.
            </p>

            <p data-aos="fade-up" className="mt-12 text-xs font-semibold tracking-[0.18em] text-ink/55 uppercase">
              Committed to
            </p>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 sm:gap-x-8">
              {COMMITMENTS.map((item, index) => (
                <li
                  key={item}
                  data-aos="fade-up"
                  data-aos-delay={index * 60}
                  className="flex items-baseline gap-3 border-t border-ink/15 py-4 text-ink"
                >
                  <span className="font-serif text-sm text-brand-700 italic">0{index + 1}</span>
                  <span className="font-serif text-xl">{item}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/about"
              data-aos="fade-up"
              className="group mt-10 inline-flex w-fit cursor-pointer items-center gap-2 border-b border-ink pb-1 text-sm font-semibold text-ink"
            >
              More about Tossy Farms
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
