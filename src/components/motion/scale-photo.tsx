"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { FarmPhoto } from "@/components/farm-photo";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type ScalePhotoProps = {
  src: string;
  alt: string;
  sizes: string;
  /** Sizing, position and shape of the frame, e.g. "relative aspect-4/5 rounded-3xl" or "absolute inset-0". */
  className: string;
  imageClassName?: string;
  eager?: boolean;
  /** "settle" eases down to full size as it scrolls in; "grow" zooms slowly as it scrolls away (heroes). */
  mode?: "settle" | "grow";
};

/** Farm photo with a subtle scale tied to scroll. */
export function ScalePhoto({ src, alt, sizes, className, imageClassName, eager, mode = "settle" }: ScalePhotoProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const grow = mode == "grow";
        gsap.fromTo(
          "[data-scale]",
          { scale: grow ? 1 : 1.12 },
          {
            scale: grow ? 1.12 : 1,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: grow ? "top top" : "top bottom",
              end: grow ? "bottom top" : "center center",
              scrub: true,
            },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={cn("overflow-hidden", className)}>
      <div data-scale className="absolute inset-0">
        <FarmPhoto src={src} alt={alt} sizes={sizes} eager={eager} className="size-full" imageClassName={imageClassName} />
      </div>
    </div>
  );
}
