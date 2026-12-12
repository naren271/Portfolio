"use client";

import { useEffect, useRef } from "react";

/**
 * Big name whose letters get heavier and wider as the cursor gets close.
 * Uses the variable font Roboto Flex ("wght" and "wdth" axes).
 */
export default function TextPressure({ text, label }: { text: string; label: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const spansRef = useRef<HTMLSpanElement[]>([]);
  const chars = [...text];

  useEffect(() => {
    const box = boxRef.current!;
    const title = titleRef.current!;
    const spans = spansRef.current;

    let base = 0;
    let fs = 0;
    const size = () => {
      base = fs = Math.min(260, Math.max(40, box.clientWidth / (chars.length / 2)));
      title.style.fontSize = fs + "px";
      box.style.height = fs * 0.74 + "px"; // capital letters are ~0.72em tall
    };
    // Shrink the text if the widened letters would overflow, grow back when they narrow
    const fit = () => {
      const ratio = title.scrollWidth / box.clientWidth;
      if (ratio > 1.001) fs *= 0.97;
      else if (ratio < 0.98 && fs < base) fs = Math.min(base, fs * 1.01);
      else return;
      title.style.fontSize = fs + "px";
    };
    size();
    window.addEventListener("resize", size);

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight * 0.38 };
    const target = { ...mouse };
    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };
    const onTouch = (e: TouchEvent) => {
      target.x = e.touches[0].clientX;
      target.y = e.touches[0].clientY;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(box);

    const attr = (d: number, min: number, max: number, maxD: number) =>
      Math.max(min, max - Math.abs((max * d) / maxD) + min);

    let raf = 0;
    const loop = () => {
      if (visible) {
        mouse.x += (target.x - mouse.x) / 15;
        mouse.y += (target.y - mouse.y) / 15;
        const maxD = title.getBoundingClientRect().width / 2;
        spans.forEach((s) => {
          const r = s.getBoundingClientRect();
          const d = Math.hypot(mouse.x - (r.left + r.width / 2), mouse.y - (r.top + r.height / 2));
          const wdth = Math.floor(attr(d, 25, 151, maxD));
          const wght = Math.floor(attr(d, 100, 900, maxD));
          s.style.fontVariationSettings = `"wght" ${wght}, "wdth" ${wdth}`;
        });
        fit();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", size);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("touchmove", onTouch);
    };
  }, [chars.length]);

  return (
    <div className="tp-box" ref={boxRef}>
      <h1 className="tp-title" ref={titleRef} aria-label={label}>
        {chars.map((c, i) => (
          <span
            key={i}
            aria-hidden="true"
            ref={(el) => {
              if (el) spansRef.current[i] = el;
            }}
            style={{ transitionDelay: `${0.25 + i * 0.07}s` }}
          >
            {c}
          </span>
        ))}
      </h1>
    </div>
  );
}
