import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { ScalePhoto } from "@/components/motion/scale-photo";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";

const COMMITMENTS = ["Quality food production", "Sustainable agriculture", "Food security", "Community empowerment"];

export function HomeAbout() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <ScalePhoto
          src="/farm/piglets-resting.jpeg"
          alt="Piglets resting at Tossy Farms"
          sizes="(min-width: 1024px) 520px, 100vw"
          className="relative aspect-4/5 rounded-3xl lg:col-span-5 lg:aspect-auto lg:min-h-[40rem]"
        />

        <div className="lg:col-span-7 lg:py-6">
          <SectionHeading title="Rooted in our community." />
          <p data-aos="fade-up" className="mt-7 text-2xl leading-snug font-semibold text-brand-700 sm:text-3xl">
            We believe that good food starts with good soil and a deep respect for nature. We see farmers as stewards of
            the earth.
          </p>
          <div className="mt-7 max-w-2xl space-y-4 text-lg leading-relaxed text-ink/70">
            <p data-aos="fade-up">
              Tossy Farms is a diversified, integrated agribusiness enterprise. Rooted in our community, we are
              dedicated to producing fresh, nutritious and responsibly sourced food while promoting farming practices
              that preserve the land for future generations.
            </p>
            <p data-aos="fade-up">
              Managed by experienced agricultural professionals and dedicated farm personnel, we combine practical
              farming expertise, locally engineered solutions and efficient production processes to create value across
              the agricultural value chain.
            </p>
          </div>

          <h3 data-aos="fade-up" className="mt-9 text-xl text-ink">
            Committed to
          </h3>
          <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
            {COMMITMENTS.map((item, index) => (
              <li
                key={item}
                data-aos="fade-up"
                data-aos-delay={index * 60}
                className="flex items-center gap-3 text-lg font-semibold text-ink"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-700 text-white">
                  <Check className="size-4" strokeWidth={3} aria-hidden />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div data-aos="fade-up" className="mt-10">
            <Button asChild size="lg">
              <Link href="/about">
                More about Tossy Farms
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
