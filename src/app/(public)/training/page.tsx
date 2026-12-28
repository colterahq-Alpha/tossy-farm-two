import type { Metadata } from "next";

import { TrainingView } from "@/components/training-components/training-view";

export const metadata: Metadata = {
  title: "Training",
  description:
    "Practical agricultural training and capacity-building programmes for individuals, farmers, young people, corporates and cooperatives.",
};

export default function TrainingPage() {
  return <TrainingView />;
}
