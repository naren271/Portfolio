"use client";

import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { opening } from "@/lib/opening";
import { gsap, motionOK } from "@/lib/motion";

gsap.registerPlugin(SplitText);

/** The words of the home page. Headings arrive letter by letter while the camera moves, the rest rises line by line after them.
 *  Going back up plays it in reverse. Reduced motion: everything simply stands there. */
export default function ScrollStory() {
  useGSAP((_, contextSafe) => {
    if (!motionOK()) return;
    // The first screen's words wait for the opening (the CSS keeps them clear until then)
    const words = contextSafe!(() => {
      if (!document.querySelector(".hero-copy")) return;
      gsap.timeline()
        .to(".hero-copy", { opacity: 1, duration: 0.7, ease: "power1.out" })
        .from(".hero-city, #hero h1, .hero-tagline, #hero .btn", { y: 26, opacity: 0, duration: 0.8, ease: "power2.out", stagger: 0.16 }, 0)
        .fromTo(".hero-nav", { y: -14 }, { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }, 0.35);
    });
    void opening.words.then(words);
    // In a held section the words stand still, so they wait for the section and not for their own place
    const when = (el: HTMLElement, start: string) => {
      const pin = el.closest(".pin");
      return pin
        ? { trigger: pin.parentElement!, start: "top 52%", toggleActions: "play none none reverse" }
        : { trigger: el, start, toggleActions: "play none none reverse" };
    };
    gsap.utils.toArray<HTMLElement>("[data-letters]").forEach((el) => {
      SplitText.create(el, {
        type: "words,chars",
        onSplit: (split) =>
          gsap.from(split.chars, { yPercent: 55, rotate: 7, opacity: 0, duration: 0.75, ease: "power3.out", stagger: { amount: Math.min(0.9, split.chars.length * 0.045) }, scrollTrigger: when(el, "top 86%") }),
      });
    });
    gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
      const pin = el.closest(".pin");
      const wait = pin ? 0.35 + [...pin.querySelectorAll("[data-rise]")].indexOf(el) * 0.13 : 0;
      gsap.from(el, { y: 30, opacity: 0, duration: 0.8, delay: wait, ease: "power2.out", scrollTrigger: when(el, "top 92%") });
    });
    // The bands of names also answer to the scroll
    gsap.utils.toArray<HTMLElement>(".band").forEach((band, i) => {
      const way = i % 2 ? 1 : -1;
      // Moved here and not in the CSS: the film reads their places in the same frame, so glass and name stay together
      gsap.fromTo(band.children, { xPercent: i % 2 ? -100 : 0 }, { xPercent: i % 2 ? 0 : -100, duration: [60, 74, 66][i], ease: "none", repeat: -1 });
      gsap.fromTo(band, { x: () => -way * window.innerWidth * 0.12 }, { x: () => way * window.innerWidth * 0.12, ease: "none", scrollTrigger: { trigger: ".brands", start: "top bottom", end: "bottom top", scrub: 0.8, invalidateOnRefresh: true } });
    });
    gsap.utils.toArray<HTMLElement>(".tool-grid").forEach((grid) => {
      gsap.from(grid.querySelectorAll(".tool-icon"), { rotateY: -70, transformPerspective: 400, duration: 0.7, ease: "power3.out", stagger: 0.04, scrollTrigger: { trigger: grid, start: "top 85%", once: true } });
    });
    gsap.from(".cards > *", { y: 60, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.1, scrollTrigger: { trigger: ".cards", start: "top 78%", toggleActions: "play none none reverse" } });
  });

  return null;
}
