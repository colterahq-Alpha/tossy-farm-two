"use client";

import { useEffect } from "react";
import AOS from "aos";

import "aos/dist/aos.css";

let started = false;

/**
 * Starts AOS on the first page and re-scans on later ones.
 * Render it inside each view, not in the layout: AOS adds classes to the DOM, and the layout's effects
 * can run before the page has hydrated, which React reports as a mismatch.
 */
export function AosInit() {
  useEffect(() => {
    if (started) {
      AOS.refreshHard();
      return;
    }
    started = true;
    AOS.init({
      duration: 750,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  return null;
}
