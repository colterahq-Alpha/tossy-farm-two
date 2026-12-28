"use client";

import { useEffect, useState } from "react";

import { CtaBanner } from "@/components/cta-banner";
import { IntegratedModelSection } from "@/components/integrated-model-section";
import { RevealPhoto } from "@/components/motion/reveal-photo";
import { PageHero } from "@/components/page-hero";
import { CUSTOMER_SEGMENTS, OPERATIONS } from "@/lib/farm-content";
import { cn } from "@/lib/utils";

export function ProductsView() {
  const [active, setActive] = useState(OPERATIONS[0].slug);

  // Highlight the chapter crossing the middle of the viewport in the sticky index
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    OPERATIONS.forEach((operation) => {
      const element = document.getElementById(operation.slug);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <PageHero
        label="Products"
        title="Our products and *business operations.*"
        description="Tossy Farms operates across multiple agricultural sectors, providing quality products to households, retailers, food businesses, farmers and institutional customers."
        image={{
          src: "/farm/weaners-group-2.jpeg",
          alt: "Weaners in their pen at Tossy Farms",
          caption: "Weaners at the piggery",
        }}
      />

      <section className="px-4 pt-16 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="mx-auto flex max-w-7xl flex-col gap-3 border-y border-ink/15 py-5 sm:flex-row sm:items-baseline sm:gap-8"
        >
          <p className="shrink-0 text-xs font-semibold tracking-[0.18em] text-ink/55 uppercase">We supply</p>
          <p className="font-serif text-xl text-ink sm:text-2xl">
            {CUSTOMER_SEGMENTS.map((segment, index) => (
              <span key={segment}>
                {index > 0 && <span className="px-2 text-brand-700 italic sm:px-3">/</span>}
                {segment}
              </span>
            ))}
          </p>
        </div>
      </section>

      <div className="px-4 pt-10 pb-8 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <nav aria-label="Operations" className="sticky top-28 pt-16">
              <p className="text-xs font-semibold tracking-[0.18em] text-ink/55 uppercase">Index</p>
              <ol className="mt-5 space-y-1">
                {OPERATIONS.map((operation, index) => (
                  <li key={operation.slug}>
                    <a
                      href={`#${operation.slug}`}
                      aria-current={active == operation.slug ? "true" : undefined}
                      className={cn(
                        "flex cursor-pointer items-center gap-3 py-1.5 text-sm transition-colors",
                        active == operation.slug ? "text-ink" : "text-ink/45 hover:text-ink",
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "size-1.5 rounded-full bg-lime-500 transition-opacity",
                          active == operation.slug ? "opacity-100" : "opacity-0",
                        )}
                      />
                      <span className="font-serif italic">{String(index + 1).padStart(2, "0")}</span>
                      {operation.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="lg:col-span-9">
            {OPERATIONS.map((operation, index) => (
              <section
                key={operation.slug}
                id={operation.slug}
                aria-labelledby={`${operation.slug}-title`}
                className="scroll-mt-28 border-b border-ink/15 py-16 last:border-b-0 sm:py-20"
              >
                <div data-aos="fade-up" className="flex items-start justify-between gap-6">
                  <span className="font-serif text-6xl leading-none text-brand-700 italic sm:text-7xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <operation.icon className="size-14 text-brand-700 sm:size-16" strokeWidth={1.1} />
                </div>

                <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
                  <div className="md:col-span-6">
                    <h2
                      id={`${operation.slug}-title`}
                      data-aos="fade-up"
                      className="text-4xl leading-[1.05] text-ink sm:text-5xl"
                    >
                      {operation.title}
                    </h2>
                    <p data-aos="fade-up" className="mt-5 max-w-md text-base leading-relaxed text-ink/65 sm:text-lg">
                      {operation.summary}
                    </p>
                  </div>
                  <ul className="md:col-span-6 md:pt-2">
                    {operation.items.map((item, itemIndex) => (
                      <li
                        key={item}
                        data-aos="fade-up"
                        data-aos-delay={itemIndex * 60}
                        className="flex items-baseline gap-4 border-t border-ink/15 py-4 last:border-b"
                      >
                        <span className="font-serif text-sm text-brand-700 italic">
                          {String.fromCharCode(97 + itemIndex)}.
                        </span>
                        <span className="font-serif text-xl text-ink">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {operation.images.length > 0 && (
                  <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6">
                    {operation.images.slice(0, 4).map((image, imageIndex) => (
                      <div key={image.src} className={imageIndex % 2 == 1 ? "mt-10" : undefined}>
                        <RevealPhoto
                          src={image.src}
                          alt={image.alt}
                          caption={image.alt}
                          sizes="(min-width: 1024px) 440px, 50vw"
                          className="aspect-4/5"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </div>

      <IntegratedModelSection />

      <CtaBanner
        title="Buy our produce, *fresh from the farm.*"
        description="For product enquiries, bulk orders and supply to retailers, food businesses and institutions, get in touch with our team."
        primary={{ label: "Make a product enquiry", href: "/contact" }}
        secondary={{ label: "Become a buyer or partner", href: "/partnerships" }}
      />
    </>
  );
}
