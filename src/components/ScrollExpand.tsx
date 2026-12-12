"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, motionOK } from "@/lib/motion";
import { site } from "@/data/site";

/** Pinned card that opens up to full screen as you scroll, then reveals the text. */
export default function ScrollExpand() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add({ mobile: "(max-width: 767px)", desktop: "(min-width: 768px)" }, (ctx) => {
        const { mobile } = ctx.conditions as { mobile: boolean };
        const start = mobile ? "inset(25% 6% round 18px)" : "inset(20% 15% round 22px)";
        if (!motionOK()) {
          gsap.set(q(".sx-frame"), { clipPath: "inset(0% 0% round 0px)" });
          gsap.set(q(".sx-media"), { scale: 1, filter: "blur(0px)" });
          gsap.set(q(".sx-title, .sx-hint"), { opacity: 0 });
          gsap.set(q(".sx-overlay"), { opacity: 1 });
          return;
        }
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6 },
        });
        tl.fromTo(q(".sx-frame"), { clipPath: start }, { clipPath: "inset(0% 0% round 0px)", duration: 1, ease: "power2.inOut" }, 0)
          .fromTo(q(".sx-media"), { scale: 1.35, filter: "blur(8px)" }, { scale: 1, filter: "blur(0px)", duration: 1, ease: "power2.inOut" }, 0)
          .fromTo(q(".sx-hint"), { opacity: 1 }, { opacity: 0, duration: 0.2 }, 0)
          .fromTo(q(".sx-title"), { opacity: 1, scale: 1 }, { opacity: 0, scale: 1.25, duration: 0.45 }, 0)
          .fromTo(q(".sx-scrim"), { opacity: 0.25 }, { opacity: 0.6, duration: 0.4 }, 0.6)
          .fromTo(q(".sx-overlay"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.25 }, 0.7)
          .to({}, { duration: 0.05 });
      });
    },
    { scope: root },
  );

  return (
    <section id="introduction">
      <div className="sx-track" ref={root}>
        <div className="sx-stage">
          <div className="sx-frame">
            <div className="sx-media">
              <div className="art" />
              {site.philosophyImage && (
                <Image src={site.philosophyImage} alt="" fill sizes="100vw" className="object-cover" />
              )}
            </div>
            <div className="sx-scrim" />
            <div className="sx-overlay">
              <div>
                <span className="k">The Philosophy</span>
                <p>{site.philosophy}</p>
              </div>
            </div>
          </div>
          <h2 className="sx-title">The Philosophy</h2>
          <div className="sx-hint">
            <i />
            <span>Scroll to expand</span>
          </div>
        </div>
      </div>
    </section>
  );
}
