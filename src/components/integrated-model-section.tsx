"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { SectionHeading } from "@/components/section-heading";
import { MODEL_STEPS } from "@/lib/farm-content";

gsap.registerPlugin(useGSAP, ScrollTrigger);
// Mobile address bars resize the viewport while scrolling; don't re-measure the pin for that
ScrollTrigger.config({ ignoreMobileResize: true });

const cardClass =
  "flex h-[min(24rem,52svh)] min-h-72 w-[78vw] shrink-0 flex-col p-6 motion-reduce:snap-start sm:w-96 sm:p-8";

/**
 * The five-part model as a pinned, horizontally scrolling sequence at every screen size.
 * The whole section is one screen tall while pinned, so the cards are always fully in view.
 * With reduced motion it falls back to a native swipeable row.
 */
export function IntegratedModelSection({ index }: { index?: string }) {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const distance = () => Math.max(0, (track.current?.scrollWidth ?? 0) - (viewport.current?.clientWidth ?? 0));
        gsap.to(track.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: section },
  );

  return (
    <section
      ref={section}
      className="flex flex-col justify-center overflow-hidden bg-brand-950 px-4 py-24 text-cream motion-safe:h-svh motion-safe:py-10 sm:px-6 sm:py-28 sm:motion-safe:py-12 lg:px-8 lg:py-32 lg:motion-safe:py-14"
    >
      <div className="mx-auto flex min-h-0 w-full max-w-7xl flex-col">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            tone="dark"
            index={index}
            label="How we work"
            title="Our integrated *agribusiness model.*"
          />
          <p className="hidden max-w-sm text-base leading-relaxed text-cream/65 sm:block">
            We operate an integrated agricultural model that connects different farming activities and creates
            opportunities across the agricultural value chain.
          </p>
        </div>

        <div
          ref={viewport}
          className="mt-8 -mr-4 sm:-mr-6 lg:mt-12 lg:mr-0 motion-reduce:overflow-x-auto motion-reduce:pb-4"
        >
          <ol ref={track} className="flex w-max gap-4 pr-4 motion-reduce:snap-x motion-reduce:snap-mandatory sm:gap-5 sm:pr-6 lg:pr-0">
            {MODEL_STEPS.map((step, stepIndex) => (
              <li key={step.title} className={`${cardClass} justify-between border border-cream/15`}>
                <div className="flex items-start justify-between">
                  <span className="font-serif text-6xl leading-none text-lime-400 italic sm:text-7xl">
                    {String(stepIndex + 1).padStart(2, "0")}
                  </span>
                  <step.icon className="size-7 text-cream/70" strokeWidth={1.5} aria-hidden />
                </div>
                <div>
                  <h3 className="text-2xl leading-tight text-cream sm:text-3xl">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/65 sm:text-base">{step.description}</p>
                </div>
              </li>
            ))}
            <li className={`${cardClass} justify-end bg-lime-500 text-brand-950`}>
              <p className="font-serif text-xl leading-snug sm:text-2xl">
                Through this model, we seek to improve operational efficiency, minimise waste, create additional
                revenue streams and contribute to sustainable food production.
              </p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
