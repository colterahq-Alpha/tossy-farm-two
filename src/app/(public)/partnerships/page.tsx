import type { Metadata } from "next";

import { PartnershipsView } from "@/components/partnership-components/partnerships-view";

export const metadata: Metadata = {
  title: "Partnerships & Investment",
  description:
    "Partnership and investment opportunities with Tossy Farms for investors, development institutions, corporates, buyers, farmers and cooperatives.",
};

export default function PartnershipsPage() {
  return <PartnershipsView />;
}
