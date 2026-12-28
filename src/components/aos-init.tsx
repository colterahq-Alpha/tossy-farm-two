"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import AOS from "aos";

import "aos/dist/aos.css";

/** Starts AOS once, and re-scans the page after each client-side navigation. */
export function AosInit() {
  const pathname = usePathname();

  useEffect(() => {
    AOS.init({
      duration: 750,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  useEffect(() => {
    AOS.refreshHard();
  }, [pathname]);

  return null;
}
