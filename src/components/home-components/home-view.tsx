"use client";

import { CtaBanner } from "@/components/cta-banner";
import { HomeAbout } from "@/components/home-components/home-about";
import { HomeGallery } from "@/components/home-components/home-gallery";
import { HomeHero } from "@/components/home-components/home-hero";
import { HomeMarquee } from "@/components/home-components/home-marquee";
import { HomeOperations } from "@/components/home-components/home-operations";
import { HomeProgrammes } from "@/components/home-components/home-programmes";
import { HomeVision } from "@/components/home-components/home-vision";
import { IntegratedModelSection } from "@/components/integrated-model-section";
import { WhyChooseSection } from "@/components/why-choose-section";

export function HomeView() {
  return (
    <>
      <HomeHero />
      <HomeMarquee />
      <HomeAbout />
      <HomeOperations />
      <IntegratedModelSection index="03" />
      <WhyChooseSection index="04" />
      <HomeVision />
      <HomeProgrammes />
      <HomeGallery />
      <CtaBanner
        title="Visit our farm and *experience the difference.*"
        description="We invite you to experience Tossy Farms, explore our agricultural operations, discover our products and become part of our growing agricultural community."
        primary={{ label: "Visit the farm", href: "/contact" }}
        secondary={{ label: "Explore our products", href: "/products" }}
      />
    </>
  );
}
