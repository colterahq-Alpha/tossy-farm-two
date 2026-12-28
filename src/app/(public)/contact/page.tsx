import type { Metadata } from "next";

import { ContactView } from "@/components/contact-components/contact-view";

export const metadata: Metadata = {
  title: "Contact & Farm Visits",
  description:
    "Visit Tossy Farms, or get in touch about products, farm visits, training programmes, partnerships and investment.",
};

export default function ContactPage() {
  return <ContactView />;
}
