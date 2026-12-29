"use client";

import { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import { ScalePhoto } from "@/components/motion/scale-photo";

gsap.registerPlugin(useGSAP);

type PageHeroProps = {
  label: string;
  title: string;
  description: string;
  image: { src: string; alt: string };
};

/** Opener for inner pages: an inset, rounded photo panel with the title on top. */
export function PageHero({ label, title, description, image }: PageHeroProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero-item]", { y: 36, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", delay: 0.1 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="p-2 sm:p-3">
      <div className="relative flex min-h-[34rem] flex-col justify-end overflow-hidden rounded-3xl sm:min-h-[min(44rem,82svh)]">
        <ScalePhoto src={image.src} alt={image.alt} sizes="100vw" className="absolute inset-0" eager mode="grow" />
        <div aria-hidden className="absolute inset-0 bg-black/55" />

        <div className="relative mx-auto w-full max-w-page px-4 pt-32 pb-8 text-white sm:px-6 sm:pb-12 lg:px-8">
          <nav aria-label="Breadcrumb" data-hero-item>
            <ol className="flex items-center gap-2 text-sm font-medium text-white/80">
              <li>
                <Link href="/" className="cursor-pointer underline-offset-4 hover:text-white hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white">
                {label}
              </li>
            </ol>
          </nav>
          <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h1
              data-hero-item
              className="text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] text-balance lg:col-span-8"
            >
              {title}
            </h1>
            <p data-hero-item className="max-w-lg text-base leading-relaxed text-white/90 sm:text-lg lg:col-span-4">
              {description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
