import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { CONTACT, NAV_LINKS, OPERATIONS, SITE } from "@/lib/farm-content";

const CONTACT_ROWS = [
  { label: "Telephone", value: CONTACT.phone },
  { label: "Email", value: CONTACT.email },
  { label: "Farm location", value: CONTACT.location },
  { label: "Social media", value: CONTACT.social },
];

// cacheComponents forbids reading the time during prerender unless it is inside a cached function
async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-brand-950 text-cream/65">
      <div className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-cream/10 pb-16 lg:grid-cols-12">
          <p className="font-serif text-4xl leading-[1.08] text-cream sm:text-5xl lg:col-span-7">
            Healthy food. Healthy land. <em className="text-lime-400">Healthy community.</em>
          </p>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-2">
            <p className="text-sm leading-relaxed">
              For product enquiries, farm visits, training programmes, partnerships and investment opportunities.
            </p>
            <Link
              href="/contact"
              className="group mt-6 inline-flex cursor-pointer items-center gap-2 border-b border-lime-400 pb-1 text-sm font-semibold text-cream"
            >
              Get in touch
              <ArrowUpRight className="size-4 text-lime-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 py-14 md:grid-cols-4">
          <div>
            <h2 className="font-sans text-xs font-semibold tracking-[0.18em] text-cream/40 uppercase">Explore</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="cursor-pointer transition-colors hover:text-cream">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-[0.18em] text-cream/40 uppercase">
              What we produce
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
              {OPERATIONS.map((operation) => (
                <li key={operation.slug}>
                  <Link
                    href={`/products#${operation.slug}`}
                    className="cursor-pointer transition-colors hover:text-cream"
                  >
                    {operation.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h2 className="font-sans text-xs font-semibold tracking-[0.18em] text-cream/40 uppercase">Contact</h2>
            <dl className="mt-5 space-y-3 text-sm">
              {CONTACT_ROWS.map((row) => (
                <div key={row.label}>
                  <dt className="text-xs text-cream/40">{row.label}</dt>
                  <dd className="text-cream">{row.value ?? "—"}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-cream/10 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; <CopyrightYear /> {SITE.name}. All rights reserved.
          </p>
          <p className="font-serif text-sm text-cream/80 italic">{SITE.tagline}</p>
        </div>
      </div>

      {/* Oversized wordmark that bleeds off the bottom edge */}
      <p
        aria-hidden
        className="mb-[-0.16em] text-center font-brand text-[12.4vw] leading-none font-extrabold tracking-tighter whitespace-nowrap text-brand-900 select-none"
      >
        TOSSY FARMS
      </p>
    </footer>
  );
}
