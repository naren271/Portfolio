"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/** True when animations should run. Add ?motion to the URL to force them on (handy for testing). */
export function motionOK() {
  if (typeof window === "undefined") return false;
  if (new URLSearchParams(window.location.search).has("motion")) return true;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger };
