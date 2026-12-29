"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { AosInit } from "@/components/aos-init";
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
      <AosInit />
      <PageHero
        label="Contact"
        title="Visit our farm and experience the difference."
        description="We invite you to experience Tossy Farms, explore our agricultural operations, discover our products and become part of our growing agricultural community."
        image={{ src: "/farm/pig-sunlit.jpeg", alt: "A pig in a sunlit pen at Tossy Farms" }}
      />

      <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              title="Let's talk."
              description="For product enquiries, farm visits, training programmes, partnerships and investment opportunities:"
            />

            <ul className="mt-8 space-y-3">
              {QUICK_ACTIONS.map((action, index) => (
                <li key={action.label} data-aos="fade-up" data-aos-delay={index * 70}>
                  <Link
                    href={action.href}
                    className="group flex cursor-pointer items-center justify-between gap-5 rounded-3xl bg-brand-100 p-5 text-brand-950 transition-colors hover:bg-brand-200 sm:px-6"
                  >
                    <span>
                      <span className="block text-xl font-bold">{action.label}</span>
                      <span className="mt-0.5 block text-brand-950/75">{action.text}</span>
                    </span>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-900 text-white">
                      <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6">
              {CONTACT_ROWS.map((row) => (
                <div key={row.label} data-aos="fade-up">
                  <dt className="text-ink/65">{row.label}</dt>
                  <dd className="mt-1 text-xl font-bold break-words text-ink">{row.value ?? "—"}</dd>
                </div>
              ))}
            </dl>

            <p data-aos="fade-up" className="mt-10 text-lg font-semibold text-balance text-brand-700">
              {SITE.name}: {SITE.motto}
            </p>
          </div>

          {/* The anchor stays off the animated element, or jumps land short */}
          <div id="enquiry" className="lg:col-span-7">
            <div data-aos="fade-up" className="rounded-3xl bg-mist p-5 sm:p-10">
              <h2 className="text-4xl leading-none text-ink sm:text-5xl">Send us a message</h2>
              <p className="mt-4 text-lg text-ink/70">We&apos;ll get back to you as soon as possible.</p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
