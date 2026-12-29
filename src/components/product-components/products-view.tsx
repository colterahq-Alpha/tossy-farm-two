"use client";

import { AosInit } from "@/components/aos-init";
import { CtaBanner } from "@/components/cta-banner";
import { FarmPhoto } from "@/components/farm-photo";
import { IntegratedModelSection } from "@/components/integrated-model-section";
import { PageHero } from "@/components/page-hero";
import { CUSTOMER_SEGMENTS, OPERATIONS, type Operation } from "@/lib/farm-content";
import { cn } from "@/lib/utils";

type PanelStyle = { span: string; tone: string; chip: string };

const LIGHT_CHIP = "bg-white text-ink";
const DARK_CHIP = "bg-white/15 text-white";

// Panels for the operations without photos, in OPERATIONS order after the piggery: rows of 7+5 then 5+7 columns
const PANELS: PanelStyle[] = [
  { span: "lg:col-span-7", tone: "bg-brand-700 text-white", chip: DARK_CHIP },
  { span: "lg:col-span-5", tone: "bg-mist text-ink", chip: LIGHT_CHIP },
  { span: "lg:col-span-5", tone: "bg-mist text-ink", chip: LIGHT_CHIP },
  { span: "lg:col-span-7", tone: "bg-brand-100 text-brand-950", chip: LIGHT_CHIP },
  { span: "lg:col-span-7", tone: "bg-brand-950 text-white", chip: DARK_CHIP },
  { span: "lg:col-span-5", tone: "bg-mist text-ink", chip: LIGHT_CHIP },
  { span: "lg:col-span-5", tone: "bg-brand-100 text-brand-950", chip: LIGHT_CHIP },
  { span: "lg:col-span-7", tone: "bg-brand-700 text-white", chip: DARK_CHIP },
];

function ItemChips({ operation, chip }: { operation: Operation; chip: string }) {
  // A single item only repeats the summary
  if (operation.items.length < 2) return null;

  return (
    <ul className="mt-6 flex flex-wrap gap-2">
      {operation.items.map((item) => (
        <li key={item} className={cn("rounded-full px-4 py-2 text-base font-semibold", chip)}>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ProductsView() {
  const withPhotos = OPERATIONS.filter((operation) => operation.images.length > 0);
  const withoutPhotos = OPERATIONS.filter((operation) => operation.images.length == 0);

  return (
    <>
      <AosInit />
      <PageHero
        label="Products"
        title="Our products and business operations."
        description="Tossy Farms operates across multiple agricultural sectors, providing quality products to households, retailers, food businesses, farmers and institutional customers."
        image={{ src: "/farm/weaners-group-2.jpeg", alt: "Weaners in their pen at Tossy Farms" }}
      />

      <div className="px-4 pt-6 pb-20 sm:px-6 sm:pt-10 sm:pb-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Operations">
            <ul className="grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-9">
              {OPERATIONS.map((operation) => (
                <li key={operation.slug} className="flex">
                  <a
                    href={`#${operation.slug}`}
                    className="flex w-full cursor-pointer flex-col gap-3 rounded-2xl border border-border p-3 text-sm leading-tight font-semibold text-ink transition-colors hover:border-brand-700 hover:bg-brand-700 hover:text-white"
                  >
                    <operation.icon className="size-9" />
                    {operation.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-14 flex flex-col gap-4 sm:mt-20 lg:flex-row lg:items-baseline lg:gap-10">
            <h2 data-aos="fade-up" className="shrink-0 text-3xl leading-none text-ink sm:text-4xl">
              We supply
            </h2>
            <ul data-aos="fade-up" className="flex flex-wrap gap-x-7 gap-y-2 text-xl font-semibold text-brand-700 sm:text-2xl">
              {CUSTOMER_SEGMENTS.map((segment) => (
                <li key={segment}>{segment}</li>
              ))}
            </ul>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:mt-14 sm:gap-4 lg:grid-cols-12">
            {withPhotos.map((operation) => (
              <section
                key={operation.slug}
                id={operation.slug}
                aria-labelledby={`${operation.slug}-title`}
                className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-12 lg:auto-rows-[18rem] lg:grid-cols-4"
              >
                <div className="relative col-span-2 flex min-h-[30rem] flex-col justify-between gap-10 overflow-hidden rounded-3xl p-6 text-white sm:p-9 lg:row-span-2 lg:min-h-0">
                  <FarmPhoto
                    src={operation.images[0].src}
                    alt={operation.images[0].alt}
                    sizes="(min-width: 1024px) 630px, 100vw"
                    className="absolute inset-0"
                  />
                  <div aria-hidden className="absolute inset-0 bg-black/45" />
                  <operation.icon className="relative size-20" strokeWidth={1.4} />
                  <div className="relative">
                    <h2 id={`${operation.slug}-title`} className="text-5xl leading-none sm:text-7xl">
                      {operation.title}
                    </h2>
                    <p className="mt-4 max-w-md text-lg leading-relaxed">{operation.summary}</p>
                    <ItemChips operation={operation} chip="bg-white text-ink" />
                  </div>
                </div>
                {operation.images.slice(1, 4).map((image, index) => (
                  <div
                    key={image.src}
                    data-aos="fade-up"
                    data-aos-delay={index * 70}
                    className={cn(
                      "overflow-hidden rounded-3xl",
                      // Last photo runs wide under the other two
                      index == 2 ? "col-span-2 aspect-3/2 lg:aspect-auto" : "aspect-square lg:aspect-auto",
                    )}
                  >
                    <FarmPhoto
                      src={image.src}
                      alt={image.alt}
                      sizes={index == 2 ? "(min-width: 1024px) 630px, 100vw" : "(min-width: 1024px) 310px, 50vw"}
                      className="size-full"
                    />
                  </div>
                ))}
              </section>
            ))}

            {withoutPhotos.map((operation, index) => {
              const { span, tone, chip } = PANELS[index % PANELS.length];
              return (
                // The anchor stays off the animated element, or jumps land short
                <section
                  key={operation.slug}
                  id={operation.slug}
                  aria-labelledby={`${operation.slug}-title`}
                  className={cn("flex", span)}
                >
                  <div
                    data-aos="fade-up"
                    data-aos-delay={(index % 2) * 80}
                    className={cn("flex w-full flex-col justify-between gap-10 rounded-3xl p-6 sm:p-9 lg:min-h-96", tone)}
                  >
                    <operation.icon className="size-20 sm:size-28" strokeWidth={1.2} />
                    <div>
                      <h2 id={`${operation.slug}-title`} className="text-4xl leading-none text-balance sm:text-5xl">
                        {operation.title}
                      </h2>
                      <p className="mt-4 max-w-xl text-lg leading-relaxed">{operation.summary}</p>
                      <ItemChips operation={operation} chip={chip} />
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <IntegratedModelSection />
      </div>

      <CtaBanner
        title="Buy our produce, fresh from the farm."
        description="For product enquiries, bulk orders and supply to retailers, food businesses and institutions, get in touch with our team."
        primary={{ label: "Make a product enquiry", href: "/contact" }}
        secondary={{ label: "Become a buyer or partner", href: "/partnerships" }}
      />
    </>
  );
}
