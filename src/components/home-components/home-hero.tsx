"use client";

import { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";

import { RevealPhoto } from "@/components/motion/reveal-photo";
import { Button } from "@/components/ui/button";
import { OPERATIONS, SITE } from "@/lib/farm-content";

gsap.registerPlugin(useGSAP);

const HIGHLIGHTS = [
  { title: `${OPERATIONS.length} farming operations`, text: "Livestock, poultry, fish, crops, vegetables and organic manure." },
  { title: "Training & empowerment", text: "Practical programmes for farmers, young people and organisations." },
  { title: "Partnerships & investment", text: "Opportunities to grow a sustainable agribusiness with us." },
];

export function HomeHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.from("[data-hero-line]", { yPercent: 105, duration: 1.2, stagger: 0.12 }, 0.1).from(
          "[data-hero-fade]",
          { y: 20, autoAlpha: 0, duration: 0.9, stagger: 0.08 },
          0.5,
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="px-4 pt-32 sm:px-6 sm:pt-40 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div
          data-hero-fade
          className="flex items-center justify-between gap-6 border-b border-ink/15 pb-5 text-xs font-semibold tracking-[0.18em] text-ink/55 uppercase"
        >
          <span>{SITE.strapline}</span>
          <span className="hidden md:block">Piggery &middot; Poultry &middot; Fish &middot; Crops &middot; More</span>
        </div>

        <h1 className="mt-10 text-[clamp(3rem,7.4vw,7.25rem)] leading-[0.95] text-ink sm:mt-14">
          <span className="block overflow-hidden pb-[0.06em]">
            <span data-hero-line className="block">
              Rooted in Nature.
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.1em]">
            <span data-hero-line className="block">
              Growing for <em className="text-brand-700">Tomorrow.</em>
            </span>
          </span>
        </h1>

        <div className="mt-10 grid grid-cols-1 gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between gap-10 lg:col-span-4">
            <div>
              <p data-hero-fade className="max-w-sm text-base leading-relaxed text-ink/70 sm:text-lg">
                Whether you are looking for fresh farm produce, quality livestock, healthy protein sources,
                agricultural training or opportunities to invest in agriculture, Tossy Farms is your trusted partner.
              </p>
              <div data-hero-fade className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Button asChild size="lg">
                  <Link href="/products">
                    Explore our products
                    <ArrowRight />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/contact">Visit the farm</Link>
                </Button>
              </div>
            </div>
            <p data-hero-fade className="hidden font-serif text-xl leading-snug text-ink italic lg:block">
              &ldquo;{SITE.promise}&rdquo;
            </p>
          </div>

          <div className="lg:col-span-8">
            <RevealPhoto
              src="/farm/pigs-outdoor-pen-1.jpeg"
              alt="Pigs in the outdoor pen at Tossy Farms"
              caption="The piggery's outdoor pens at Tossy Farms"
              sizes="(min-width: 1024px) 840px, 100vw"
              className="aspect-4/3 sm:aspect-16/10"
              eager
              immediate
            />
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-1 border-t border-ink/15 sm:grid-cols-3">
          {HIGHLIGHTS.map((item, index) => (
            <li
              key={item.title}
              data-hero-fade
              className="border-b border-ink/15 py-6 sm:border-b-0 sm:py-8 sm:pr-8 sm:not-first:border-l sm:not-first:pl-8"
            >
              <span className="font-serif text-sm text-brand-700 italic">({String(index + 1).padStart(2, "0")})</span>
              <h2 className="mt-3 text-2xl text-ink">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
