import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { FarmPhoto } from "@/components/farm-photo";
import { SectionHeading } from "@/components/section-heading";
import { OPERATIONS } from "@/lib/farm-content";
import { cn } from "@/lib/utils";

type TileStyle = { size: "large" | "wide" | "small"; tone: string };

// 16 cells on a 4-column grid. Same order as OPERATIONS; the first (piggery) carries the photo.
const TILES: TileStyle[] = [
  { size: "large", tone: "bg-brand-950 text-white" },
  { size: "wide", tone: "bg-lime-500 text-brand-950" },
  { size: "small", tone: "bg-brand-700 text-white" },
  { size: "small", tone: "bg-white text-ink" },
  { size: "small", tone: "bg-white text-ink" },
  { size: "small", tone: "bg-brand-950 text-white" },
  { size: "wide", tone: "bg-brand-100 text-brand-950" },
  { size: "wide", tone: "bg-white text-ink" },
  { size: "wide", tone: "bg-brand-700 text-white" },
];

const SIZES = {
  large: "col-span-2 row-span-2 min-h-96",
  wide: "col-span-2 min-h-56",
  small: "min-h-48",
};

export function HomeOperations() {
  return (
    <section className="bg-mist px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title="Our products and business operations."
          description="Quality products for households, retailers, food businesses, farmers and institutional customers."
        />

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-4 lg:auto-rows-[minmax(15rem,auto)] lg:grid-cols-4">
          {OPERATIONS.map((operation, index) => {
            const { size, tone } = TILES[index];
            const photo = operation.images[0];
            const roomy = size != "small";

            return (
              <li key={operation.slug} data-aos="fade-up" data-aos-delay={(index % 4) * 70} className={cn("flex", SIZES[size])}>
                <Link
                  href={`/products#${operation.slug}`}
                  className={cn(
                    "group relative flex w-full cursor-pointer flex-col justify-between gap-6 overflow-hidden rounded-3xl p-4 sm:p-6",
                    tone,
                  )}
                >
                  {photo && (
                    <>
                      <FarmPhoto
                        src={photo.src}
                        alt={photo.alt}
                        sizes="(min-width: 1024px) 630px, 100vw"
                        className="absolute inset-0 transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                      />
                      <span aria-hidden className="absolute inset-0 bg-black/40" />
                    </>
                  )}

                  <span className="relative flex items-start justify-between gap-3">
                    <operation.icon
                      className={cn("shrink-0", roomy ? "size-16 sm:size-20" : "size-14 sm:size-18")}
                      strokeWidth={1.4}
                    />
                    <ArrowUpRight
                      className="size-6 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden
                    />
                  </span>

                  <span className="relative block">
                    <span
                      className={cn(
                        "block font-display leading-none font-extrabold tracking-[-0.035em] font-stretch-108%",
                        size == "large" && "text-5xl sm:text-7xl",
                        size == "wide" && "text-3xl sm:text-4xl",
                        size == "small" && "text-lg leading-tight sm:text-2xl",
                      )}
                    >
                      {operation.title}
                    </span>
                    {roomy && (
                      <span className={cn("mt-3 block leading-snug", size == "large" ? "text-lg" : "text-base")}>
                        {operation.items.join(", ")}
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
