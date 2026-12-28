"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { FarmPhoto } from "@/components/farm-photo";
import { SectionHeading } from "@/components/section-heading";
import { OPERATIONS } from "@/lib/farm-content";
import { cn } from "@/lib/utils";

export function HomeOperations() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-sand/50 px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              index="02"
              label="What we do"
              title="Our products and *business operations.*"
              description="Quality products for households, retailers, food businesses, farmers and institutional customers."
            />

            {/* Preview of the hovered operation (desktop only) */}
            <div data-aos="fade-up" className="relative mt-12 hidden aspect-5/4 overflow-hidden rounded-sm bg-brand-900 lg:block">
              {OPERATIONS.map((operation, index) => {
                const photo = operation.images[0];
                return (
                  <div
                    key={operation.slug}
                    aria-hidden={index != active}
                    className={cn(
                      "absolute inset-0 transition-opacity duration-500",
                      index == active ? "opacity-100" : "opacity-0",
                    )}
                  >
                    {photo ? (
                      <FarmPhoto src={photo.src} alt={photo.alt} sizes="480px" className="size-full" />
                    ) : (
                      <div className="flex size-full items-center justify-center">
                        <operation.icon className="size-40 text-cream" strokeWidth={0.9} />
                      </div>
                    )}
                    <p className="absolute bottom-0 left-0 bg-cream px-4 py-2.5 font-serif text-lg text-ink">
                      {operation.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <ol className="lg:col-span-7" onMouseLeave={() => setActive(0)}>
          {OPERATIONS.map((operation, index) => (
            <li key={operation.slug} data-aos="fade-up" data-aos-delay={(index % 3) * 60}>
              <Link
                href={`/products#${operation.slug}`}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                className="group grid cursor-pointer grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 border-t border-ink/15 py-6 sm:grid-cols-[3.5rem_1fr_auto] sm:py-7"
              >
                <span className="font-serif text-base text-brand-700 italic">{String(index + 1).padStart(2, "0")}</span>
                <span className="min-w-0">
                  <span className="flex items-center gap-3">
                    <operation.icon className="size-7 shrink-0 text-brand-700 lg:hidden" />
                    <span
                      className={cn(
                        "block font-serif text-2xl leading-tight transition-all duration-300 sm:text-4xl",
                        index == active ? "text-brand-700 lg:translate-x-2" : "text-ink",
                      )}
                    >
                      {operation.title}
                    </span>
                  </span>
                  <span className="mt-2 block truncate text-sm text-ink/55">{operation.items.join(" · ")}</span>
                </span>
                <span
                  className={cn(
                    "flex size-11 items-center justify-center rounded-full border transition-colors duration-300",
                    index == active ? "border-brand-900 bg-brand-900 text-cream" : "border-ink/15 text-ink",
                  )}
                >
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
