"use client";

import { useEffect, useRef } from "react";
import TextPressure from "./TextPressure";
import Magnetic from "./Magnetic";
import { site } from "@/data/site";

const DUST: [number, number][] = [
  [12, 8], [25, 82], [40, 15], [58, 91], [72, 24], [18, 64], [84, 45], [33, 37], [67, 78],
  [50, 6], [28, 95], [88, 12], [15, 48], [44, 71], [79, 58], [62, 31], [92, 84], [38, 52],
];

export default function Hero() {
  const glowRef = useRef<HTMLDivElement>(null);

  // Orange glow drifts toward the cursor
  useEffect(() => {
    const glow = glowRef.current!;
    const pos = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 80;
      target.y = (e.clientY / window.innerHeight - 0.5) * 60;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    let raf = 0;
    const loop = () => {
      pos.x += (target.x - pos.x) / 15;
      pos.y += (target.y - pos.y) / 15;
      glow.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section id="hero">
      <div className="hero-vignette" />
      <div className="hero-glow" ref={glowRef} />
      <div className="hero-glow corner" />
      <div className="dust" aria-hidden="true">
        {DUST.map(([top, left], i) => {
          const size = 1.1 + ((i * 37) % 18) / 10;
          return (
            <span
              key={i}
              style={{
                top: `${top}%`,
                left: `${left}%`,
                width: size,
                height: size,
                background: i % 3 === 0 ? "rgba(196,38,37,.55)" : "rgba(231,244,238,.22)",
                ["--d" as string]: `${5.2 + (i % 7) * 0.5}s`,
                ["--dl" as string]: `${i * 0.6}s`,
              }}
            />
          );
        })}
      </div>

      <div className="hero-tag intro from-left">
        <i />
        <span>{site.tagline}</span>
      </div>

      <div className="hero-title">
        <TextPressure text={site.heroName} label={site.fullName} />
        <p className="hero-tagline intro">{site.heroLine}</p>
      </div>

      <p className="hero-sub intro from-left">{site.intro}</p>

      <div className="hero-ctas intro from-right">
        <Magnetic>
          <a href="#projects" className="btn btn-ember">
            <span className="circle">
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M1 11L11 1M11 1H3M11 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            Explore Work →
          </a>
        </Magnetic>
        <Magnetic>
          <a href="#contact" className="btn btn-ghost">
            Let&apos;s Talk →
          </a>
        </Magnetic>
      </div>

      <div className="scroll-cue intro" aria-hidden="true">
        <span>Scroll</span>
        <div>
          <i />
        </div>
      </div>
      <div className="hero-fade" />
    </section>
  );
}
