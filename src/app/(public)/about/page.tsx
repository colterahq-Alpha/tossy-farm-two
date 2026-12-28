import type { Metadata } from "next";

import { AboutView } from "@/components/about-components/about-view";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Who we are, our vision and mission, and our commitment to quality food production, sustainable agriculture and community empowerment.",
};

export default function AboutPage() {
  return <AboutView />;
}
