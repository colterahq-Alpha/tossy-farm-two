"use client";

import { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";

import { ScalePhoto } from "@/components/motion/scale-photo";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(useGSAP);

export function HomeHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .from("[data-hero-line]", { yPercent: 110, duration: 1.1, stagger: 0.12 }, 0.15)
          .from("[data-hero-fade]", { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, 0.6);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-brand-950 text-white">
      <ScalePhoto
        src="/farm/weaners-group-1.jpeg"
        alt="Weaners in their pen at Tossy Farms"
        sizes="100vw"
        className="absolute inset-0"
        eager
        mode="grow"
      />
      <div aria-hidden className="absolute inset-0 bg-black/45" />

      <div className="relative mx-auto w-full max-w-page px-4 pt-28 pb-8 sm:px-6 sm:pb-12 lg:px-8">
        <h1 className="text-[clamp(2.9rem,7.4vw,7rem)] leading-[0.92] tracking-[-0.045em]">
          <span className="block overflow-hidden pb-[0.12em]">
            <span data-hero-line className="block">
              Rooted in Nature.
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.12em]">
            <span data-hero-line className="block">
              Growing for Tomorrow.
            </span>
          </span>
        </h1>

        <div className="mt-5 flex flex-col gap-7 sm:mt-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <p data-hero-fade className="max-w-xl text-base leading-relaxed sm:text-lg">
            Whether you are looking for fresh farm produce, quality livestock, healthy protein sources, agricultural
            training or opportunities to invest in agriculture, Tossy Farms is your trusted partner.
          </p>
          <div data-hero-fade className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Button asChild variant="lime" size="lg">
              <Link href="/products">
                Explore our products
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="ghostLight" size="lg">
              <Link href="/contact">Visit the farm</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
