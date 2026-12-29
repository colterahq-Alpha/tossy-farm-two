"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { SectionHeading } from "@/components/section-heading";
import { MODEL_STEPS } from "@/lib/farm-content";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Each card gets a step lighter, ending on the lime summary
const TONES = ["bg-brand-950", "bg-brand-900", "bg-brand-800", "bg-brand-700", "bg-brand-600"];

const CARD_COUNT = MODEL_STEPS.length + 1;
/** How much of each card stays visible above the next one, in rem. */
const PEEK = 0.75;

const cardClass =
  "flex h-88 origin-top flex-col justify-between rounded-3xl p-6 sm:h-96 sm:p-9 lg:h-[min(28rem,62svh)] lg:min-h-80";

/** Stacking offsets: cards stick a little lower each time, and the margins let the finished pile leave as one. */
function stackStyle(index: number) {
  return {
    top: `calc(var(--stack-top) + ${index * PEEK}rem)`,
    marginBottom: `${(CARD_COUNT - 1 - index) * PEEK}rem`,
  };
}

/**
 * The five-part model as cards that stack on top of each other while scrolling.
 * The stacking is plain CSS sticky; GSAP only shrinks the covered cards. With reduced motion it is a simple list.
 */
export function IntegratedModelSection() {
  const root = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-stack-item]");
        items.slice(0, -1).forEach((item, index) => {
          gsap.to(item.querySelector("[data-stack-card]"), {
            scale: 1 - (items.length - 1 - index) * 0.012,
            ease: "none",
            scrollTrigger: { trigger: items[index + 1], start: "top bottom", end: "top 20%", scrub: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section className="bg-white px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            className="lg:sticky lg:top-32"
            title="Our integrated agribusiness model."
            description="We operate an integrated agricultural model that connects different farming activities and creates opportunities across the agricultural value chain."
          />
        </div>

        <ol
          ref={root}
          className="flex flex-col gap-4 [--stack-top:6rem] sm:[--stack-top:7rem] lg:col-span-7 lg:[--stack-top:8rem]"
        >
          {MODEL_STEPS.map((step, index) => (
            <li key={step.title} data-stack-item className="motion-safe:sticky" style={stackStyle(index)}>
              <div data-stack-card className={cn(cardClass, "text-white", TONES[index])}>
                <div className="flex items-center justify-between gap-6">
                  <step.icon className="size-14 text-lime-400 sm:size-18" strokeWidth={1.4} aria-hidden />
                  {/* Progress through the five steps */}
                  <span aria-hidden className="flex gap-1.5">
                    {MODEL_STEPS.map((item, dot) => (
                      <span
                        key={item.title}
                        className={cn("h-2 rounded-full", dot == index ? "w-8 bg-lime-400" : "w-2 bg-white/35")}
                      />
                    ))}
                  </span>
                </div>
                <div>
                  <h3 className="text-3xl leading-none text-balance sm:text-5xl">{step.title}</h3>
                  <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/90">{step.description}</p>
                </div>
              </div>
            </li>
          ))}
          <li data-stack-item className="motion-safe:sticky" style={stackStyle(MODEL_STEPS.length)}>
            <div data-stack-card className={cn(cardClass, "justify-end bg-lime-500 text-brand-950")}>
              <p className="font-display text-2xl leading-tight font-extrabold tracking-[-0.03em] font-stretch-108% sm:text-4xl">
                Through this model, we seek to improve operational efficiency, minimise waste, create additional revenue
                streams and contribute to sustainable food production.
              </p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
