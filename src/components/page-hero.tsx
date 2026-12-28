import Link from "next/link";

import { Emphasis } from "@/components/emphasis";
import { RevealPhoto } from "@/components/motion/reveal-photo";

type PageHeroProps = {
  label: string;
  /** Wrap words in *asterisks* for an italic accent. */
  title: string;
  description: string;
  image: { src: string; alt: string; caption?: string };
};

/** Editorial opener for inner pages: breadcrumb, large serif title, then a revealed photo. */
export function PageHero({ label, title, description, image }: PageHeroProps) {
  return (
    <section className="px-4 pt-36 sm:px-6 sm:pt-44 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb" data-aos="fade-up">
          <ol className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-ink/55 uppercase">
            <li>
              <Link href="/" className="cursor-pointer transition-colors hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-brand-700">
              {label}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid grid-cols-1 gap-8 border-b border-ink/15 pb-14 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h1
            data-aos="fade-up"
            data-aos-delay="80"
            className="text-[clamp(2.75rem,7vw,6.25rem)] leading-[0.98] text-balance text-ink lg:col-span-8"
          >
            <Emphasis text={title} />
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="160"
            className="max-w-md text-base leading-relaxed text-ink/65 sm:text-lg lg:col-span-4 lg:pb-3"
          >
            {description}
          </p>
        </div>

        <div className="mt-10 lg:ml-auto lg:w-3/4">
          <RevealPhoto
            src={image.src}
            alt={image.alt}
            caption={image.caption}
            sizes="(min-width: 1024px) 960px, 100vw"
            className="aspect-16/10 sm:aspect-2/1"
            eager
            immediate
          />
        </div>
      </div>
    </section>
  );
}
