import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Emphasis } from "@/components/emphasis";
import { Button } from "@/components/ui/button";

type CtaLink = { label: string; href: string };

type CtaBannerProps = {
  /** Wrap words in *asterisks* for an italic accent. */
  title: string;
  description: string;
  primary: CtaLink;
  secondary?: CtaLink;
};

/** Closing call to action: a large serif statement over a rule, with actions to the right. */
export function CtaBanner({ title, description, primary, secondary }: CtaBannerProps) {
  return (
    <section className="px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 border-t border-ink/15 pt-14 lg:grid-cols-12 lg:gap-12">
        <h2
          data-aos="fade-up"
          className="text-[clamp(2.5rem,5.5vw,5rem)] leading-[1.02] text-balance text-ink lg:col-span-8"
        >
          <Emphasis text={title} />
        </h2>
        <div data-aos="fade-up" data-aos-delay="120" className="lg:col-span-4 lg:pt-3">
          <p className="text-base leading-relaxed text-ink/65 sm:text-lg">{description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Button asChild size="lg">
              <Link href={primary.href}>
                {primary.label}
                <ArrowRight />
              </Link>
            </Button>
            {secondary && (
              <Button asChild variant="outline" size="lg">
                <Link href={secondary.href}>{secondary.label}</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
