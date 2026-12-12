"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, motionOK } from "@/lib/motion";

/** Fades and slides its content up the first time it scrolls into view. */
export default function Reveal({
  children,
  className = "",
  as: Tag = "div",
  y = 40,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "p" | "section";
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (!motionOK()) return;
    gsap.from(ref.current, {
      opacity: 0,
      y,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
    });
  });
  return (
    <Tag ref={ref as React.Ref<HTMLDivElement & HTMLParagraphElement>} className={className}>
      {children}
    </Tag>
  );
}
