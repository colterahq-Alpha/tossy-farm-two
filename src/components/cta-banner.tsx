import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

type CtaLink = { label: string; href: string };

type CtaBannerProps = {
  title: string;
  description: string;
  primary: CtaLink;
  secondary?: CtaLink;
};

/** Closing call to action: a solid lime panel. */
export function CtaBanner({ title, description, primary, secondary }: CtaBannerProps) {
  return (
    <section className="px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="rounded-3xl bg-lime-500 py-14 text-brand-950 sm:py-20">
        <div className="mx-auto grid max-w-page grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-end lg:gap-12 lg:px-8">
          <h2
            data-aos="fade-up"
            className="text-[clamp(2.5rem,5.6vw,5rem)] leading-[0.95] text-balance lg:col-span-7"
          >
            {title}
          </h2>
          <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-5">
            <p className="max-w-lg text-lg leading-relaxed">{description}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild size="lg">
                <Link href={primary.href}>
                  {primary.label}
                  <ArrowRight />
                </Link>
              </Button>
              {secondary && (
                <Button asChild variant="outline" size="lg" className="border-brand-950/50 text-brand-950">
                  <Link href={secondary.href}>{secondary.label}</Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
