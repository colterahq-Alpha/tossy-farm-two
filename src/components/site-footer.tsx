import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { CONTACT, NAV_LINKS, OPERATIONS, SITE } from "@/lib/farm-content";

const CONTACT_ROWS = [
  { label: "Telephone", value: CONTACT.phone },
  { label: "Email", value: CONTACT.email },
  { label: "Farm location", value: CONTACT.location },
  { label: "Social media", value: CONTACT.social },
];

const headingClass = "text-lg tracking-tight text-white";
const linkClass = "inline-block cursor-pointer py-1.5 transition-colors hover:text-lime-400";

// cacheComponents forbids reading the time during prerender unless it is inside a cached function
async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export function SiteFooter() {
  return (
    <footer className="px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="rounded-3xl bg-brand-950 text-white/75">
        <div className="mx-auto max-w-page px-4 pt-14 pb-8 sm:px-6 sm:pt-20 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Link
                href="/"
                aria-label={`${SITE.name} home`}
                className="inline-flex cursor-pointer rounded-3xl bg-white p-5"
              >
                <Image src="/images/logo-full.png" alt="" width={325} height={418} className="h-28 w-auto" />
              </Link>
              <p className="mt-8 max-w-sm font-display text-3xl leading-tight font-extrabold tracking-[-0.03em] text-white font-stretch-108%">
                {/* One sentence per line */}
                {SITE.motto.split(/(?<=\.) /).map((sentence) => (
                  <span key={sentence} className="block">
                    {sentence}
                  </span>
                ))}
              </p>
              <p className="mt-5 max-w-sm leading-relaxed">
                For product enquiries, farm visits, training programmes, partnerships and investment opportunities.
              </p>
              <Button asChild variant="lime" className="mt-6">
                <Link href="/contact">Get in touch</Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-7">
              <div>
                <h2 className={headingClass}>Explore</h2>
                <ul className="mt-3">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={linkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className={headingClass}>What we produce</h2>
                <ul className="mt-3">
                  {OPERATIONS.map((operation) => (
                    <li key={operation.slug}>
                      <Link href={`/products#${operation.slug}`} className={linkClass}>
                        {operation.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <h2 className={headingClass}>Contact</h2>
                <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-1">
                  {CONTACT_ROWS.map((row) => (
                    <div key={row.label}>
                      <dt className="text-sm text-white/65">{row.label}</dt>
                      <dd className="font-semibold break-words text-white">{row.value ?? "—"}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm sm:flex-row sm:justify-between">
            <p>
              &copy; <CopyrightYear /> {SITE.name}. All rights reserved.
            </p>
            <p>{SITE.tagline}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
