"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ContactForm } from "@/components/contact-components/contact-form";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { CONTACT, SITE } from "@/lib/farm-content";

const QUICK_ACTIONS = [
  { label: "Visit our farm", text: "Explore our agricultural operations", href: "#enquiry" },
  { label: "Explore our products", text: "Livestock, poultry, fish, crops and more", href: "/products" },
  { label: "Buy our produce", text: "Fresh produce and quality livestock", href: "#enquiry" },
];

const CONTACT_ROWS = [
  { label: "Telephone", value: CONTACT.phone },
  { label: "Email", value: CONTACT.email },
  { label: "Farm location", value: CONTACT.location },
  { label: "Social media", value: CONTACT.social },
];

export function ContactView() {
  return (
    <>
      <PageHero
        label="Contact"
        title="Visit our farm and *experience the difference.*"
        description="We invite you to experience Tossy Farms, explore our agricultural operations, discover our products and become part of our growing agricultural community."
        image={{ src: "/farm/pig-sunlit.jpeg", alt: "A pig in a sunlit pen at Tossy Farms", caption: "A pig in a sunlit pen at the piggery" }}
      />

      <section id="enquiry" className="scroll-mt-24 px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              index="01"
              label="Get in touch"
              title="Let's *talk.*"
              description="For product enquiries, farm visits, training programmes, partnerships and investment opportunities:"
            />

            <ul className="mt-12">
              {QUICK_ACTIONS.map((action, index) => (
                <li key={action.label} data-aos="fade-up" data-aos-delay={index * 70}>
                  <Link
                    href={action.href}
                    className="group flex cursor-pointer items-center justify-between gap-6 border-t border-ink/15 py-5"
                  >
                    <span>
                      <span className="block font-serif text-2xl text-ink transition-colors group-hover:text-brand-700">
                        {action.label}
                      </span>
                      <span className="mt-1 block text-sm text-ink/55">{action.text}</span>
                    </span>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors group-hover:border-brand-900 group-hover:bg-brand-900 group-hover:text-cream">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-ink/15 pt-8">
              {CONTACT_ROWS.map((row) => (
                <div key={row.label} data-aos="fade-up">
                  <dt className="text-xs font-semibold tracking-[0.18em] text-ink/50 uppercase">{row.label}</dt>
                  <dd className="mt-2 font-serif text-lg text-ink">{row.value ?? "—"}</dd>
                </div>
              ))}
            </dl>

            <p data-aos="fade-up" className="mt-12 font-serif text-lg text-brand-700 italic">
              {SITE.name}: {SITE.motto}
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7" data-aos="fade-up">
            <div className="rounded-sm border border-ink/10 bg-white p-6 sm:p-10">
              <p className="text-xs font-semibold tracking-[0.18em] text-brand-700 uppercase">Enquiry form</p>
              <h2 className="mt-3 text-4xl text-ink">Send us a message</h2>
              <p className="mt-3 text-sm text-ink/60">We&apos;ll get back to you as soon as possible.</p>
              <div className="mt-10">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
