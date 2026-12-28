"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type RevealTextProps = {
  /** Plain text; wrap words in *asterisks* for an italic accent. */
  text: string;
  as?: "p" | "blockquote" | "h2";
  className?: string;
  accentClassName?: string;
};

/** True when the word sits between an opening and a closing asterisk, e.g. "soil" in "*good soil here*". */
function insideAccent(words: string[], index: number) {
  const opensBefore = words.slice(0, index).join(" ").split("*").length - 1;
  return opensBefore % 2 == 1;
}

/** A statement whose words brighten one by one as it scrolls through the viewport. */
export function RevealText({ text, as: Tag = "p", className, accentClassName }: RevealTextProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-word]",
          { opacity: 0.18 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.08,
            scrollTrigger: { trigger: root.current, start: "top 80%", end: "bottom 50%", scrub: true },
          },
        );
      });
    },
    { scope: root },
  );

  const words = text.split(" ");

  return (
    <div ref={root}>
      <Tag className={className}>
        {words.map((word, index) => {
          // Each word of a multi-word *accent phrase* carries an asterisk at one end or is inside it
          const accent = word.includes("*") || insideAccent(words, index);
          const clean = word.replace(/\*/g, "");
          return (
            <span key={index} data-word className={cn(accent && cn("italic", accentClassName ?? "text-brand-700"))}>
              {clean}
              {index < words.length - 1 ? " " : ""}
            </span>
          );
        })}
      </Tag>
    </div>
  );
}
