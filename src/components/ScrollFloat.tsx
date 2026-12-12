"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, motionOK } from "@/lib/motion";

/** Heading whose letters float up one by one as it scrolls into view. */
export default function ScrollFloat({ children, className = "" }: { children: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      if (!motionOK()) return;
      gsap.fromTo(
        ref.current!.querySelectorAll(".ch"),
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          ease: "back.out(1.6)",
          stagger: 0.04,
          scrollTrigger: { trigger: ref.current, start: "top bottom-=5%", end: "bottom center+=10%", scrub: true },
        },
      );
    },
    { scope: ref },
  );

  const words = children.split(" ");
  return (
    <h2 ref={ref} className={`float-title ${className}`} aria-label={children}>
      {words.map((w, wi) => (
        <span key={wi} aria-hidden="true">
          <span className="word">
            {[...w].map((c, ci) => (
              <span className="ch" key={ci}>
                {c}
              </span>
            ))}
          </span>
          {wi < words.length - 1 && " "}
        </span>
      ))}
    </h2>
  );
}
