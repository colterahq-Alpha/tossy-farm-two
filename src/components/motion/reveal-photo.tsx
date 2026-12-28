"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { FarmPhoto } from "@/components/farm-photo";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type RevealPhotoProps = {
  src: string;
  alt: string;
  sizes: string;
  /** Sizing and shape of the frame, e.g. "aspect-4/5". */
  className?: string;
  caption?: string;
  eager?: boolean;
  /** Reveal on mount instead of on scroll (for photos above the fold). */
  immediate?: boolean;
};

/** Farm photo that opens upward as it enters the viewport, with an optional caption. */
export function RevealPhoto({ src, alt, sizes, className, caption, eager, immediate }: RevealPhotoProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = immediate ? undefined : { trigger: root.current, start: "top 85%" };
        gsap.fromTo(
          "[data-clip]",
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power3.inOut", delay: immediate ? 0.3 : 0, scrollTrigger: trigger },
        );
        gsap.fromTo(
          "[data-zoom]",
          { scale: 1.15 },
          { scale: 1, duration: 1.8, ease: "power3.out", delay: immediate ? 0.3 : 0, scrollTrigger: trigger },
        );
      });
    },
    { scope: root },
  );

  return (
    <figure ref={root}>
      <div data-clip className={cn("relative overflow-hidden rounded-sm", className)}>
        <div data-zoom className="absolute inset-0">
          <FarmPhoto src={src} alt={alt} sizes={sizes} eager={eager} className="size-full" />
        </div>
      </div>
      {caption && (
        <figcaption className="mt-3 flex gap-2 text-xs text-ink/55">
          <span aria-hidden className="text-brand-700">&#9632;</span>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
