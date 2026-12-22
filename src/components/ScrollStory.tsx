"use client";

import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { gsap, motionOK } from "@/lib/motion";

gsap.registerPlugin(SplitText);

/** The home page's scroll motion. Each section has its own small idea; the big one is About.
 *  The page scrolls normally (nothing is pinned) and text only ever starts dimmed, never hidden.
 *  The three lead projects move in WorkGrid. */
export default function ScrollStory() {
  useGSAP(() => {
    if (!motionOK()) return;
    const mm = gsap.matchMedia();
    const scrub = (trigger: string, start: string, end: string) => ({ trigger, start, end, scrub: 0.6 });
    const once = (trigger: string, start = "top 88%") => ({ trigger, start, once: true });

    // Every size: About's headline line by line, its copy, its number, then the cobalt line and the history
    mm.add("all", () => {
      SplitText.create(".about-head", {
        type: "lines",
        autoSplit: true,
        onSplit: (split) => gsap.from(split.lines, { y: 44, opacity: 0.55, duration: 0.9, ease: "power3.out", stagger: 0.14, scrollTrigger: once(".about-head") }),
      });
      gsap.from(".about-copy", { y: 26, opacity: 0.55, duration: 1, ease: "power2.out", scrollTrigger: once(".about-copy", "top 92%") });
      gsap.from(".about-stat b", { scale: 0.6, duration: 0.7, ease: "back.out(1.8)", transformOrigin: "0% 100%", scrollTrigger: once(".about-stat", "top 94%") });
      gsap.from(".about-line", { scaleX: 0, ease: "none", scrollTrigger: scrub(".about-history", "top 96%", "top 60%") });
      gsap.utils.toArray<HTMLElement>(".timeline").forEach((column) => {
        gsap.from(column.querySelectorAll("li"), { x: 28, opacity: 0.55, duration: 0.7, ease: "power3.out", stagger: 0.12, scrollTrigger: { trigger: column, start: "top 88%", once: true } });
      });
      gsap.from(".tool-icon", { rotateY: -70, transformPerspective: 400, duration: 0.7, ease: "power3.out", stagger: 0.04, scrollTrigger: once(".tool-grid", "top 85%") });
    });

    // Desktop: the scroll itself moves things
    mm.add("(min-width: 900px)", () => {
      // The title comes apart as the hero leaves
      gsap.to(".ht-0", { xPercent: 22, ease: "none", scrollTrigger: scrub("#hero", "top top", "bottom top") });
      gsap.to(".ht-1", { xPercent: -9, ease: "none", scrollTrigger: scrub("#hero", "top top", "bottom top") });
      gsap.from(".about-label", { xPercent: -28, ease: "none", scrollTrigger: scrub(".about-label", "top 100%", "top 45%") });
      gsap.fromTo(".about-frame", { clipPath: "inset(16% 20% 16% 20% round 60px)" }, { clipPath: "inset(0% 0% 0% 0% round 24px)", ease: "none", scrollTrigger: scrub(".about-frame", "top 95%", "top 40%") });
      gsap.fromTo(".about-frame video", { scale: 1.16 }, { scale: 1, ease: "none", scrollTrigger: scrub(".about-frame", "top 95%", "top 20%") });
      // Services: the columns arrive at different heights and settle level
      gsap.utils.toArray<HTMLElement>(".service-cards li").forEach((card, i) => {
        gsap.from(card, { y: 30 + (i % 3) * 46, ease: "none", scrollTrigger: scrub(".service-cards", "top 100%", "top 55%"), clearProps: "transform" });
      });
      gsap.from(".contact h2 span", { scale: 0.82, ease: "none", scrollTrigger: scrub("#contact", "top 85%", "top 35%") });
    });

    // Phones: only a short opening of the picture
    mm.add("(max-width: 899px)", () => {
      gsap.fromTo(".about-frame", { clipPath: "inset(7% 7% 7% 7% round 36px)" }, { clipPath: "inset(0% 0% 0% 0% round 24px)", duration: 0.9, ease: "power3.out", scrollTrigger: once(".about-frame") });
    });
  });

  return null;
}
