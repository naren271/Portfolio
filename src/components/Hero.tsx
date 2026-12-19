"use client";

import { useEffect, useRef } from "react";
import { gsap, motionOK } from "@/lib/motion";
import { ArrowIcon } from "./Icons";
import { site } from "@/data/site";

/** First screen: the letters of the name swell near the pointer, with red smoke behind them. */
export default function Hero() {
  const smokeRef = useRef<HTMLCanvasElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!motionOK()) return;
    const canvas = smokeRef.current!;
    const letters = [...nameRef.current!.children] as HTMLElement[];
    const weight = letters.map(() => 0);
    let alive = true;
    let ember: ReturnType<typeof import("@/lib/ember").createEmber> | undefined;
    let pointer: { x: number; y: number } | null = null;
    let moved = -10;
    const eye = { x: 0, y: 0 };

    const load = () =>
      import("@/lib/ember")
        .then(({ createEmber }) => {
          if (!alive) return;
          ember = createEmber(canvas);
          ember.resize();
        })
        .catch(() => {}); // no WebGL: the soft glow behind the name stays
    if (document.querySelector(".loader")) window.addEventListener("site:open", load, { once: true });
    else load();

    const tick = (time: number, delta: number) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.bottom < 0) return;
      const name = nameRef.current!.getBoundingClientRect();
      const middle = name.top + name.height / 2;
      // Left alone, the light wanders along the name by itself
      const goal =
        pointer && time - moved < 4
          ? pointer
          : { x: name.left + name.width * (0.5 + 0.42 * Math.sin(time * 0.45)), y: middle + name.height * 0.25 * Math.sin(time * 0.9) };
      const ease = 1 - Math.exp((-delta / 1000) * 7);
      if (!eye.x) Object.assign(eye, goal);
      eye.x += (goal.x - eye.x) * ease;
      eye.y += (goal.y - eye.y) * ease;
      const centers = letters.map((letter) => {
        const r = letter.getBoundingClientRect();
        return r.left + r.width / 2;
      });
      letters.forEach((letter, i) => {
        const near = Math.max(0, 1 - Math.hypot(centers[i] - eye.x, (middle - eye.y) * 0.5) / (name.width * 0.36));
        weight[i] += (near - weight[i]) * ease;
        letter.style.fontVariationSettings = `"wght" ${Math.round(100 + 900 * weight[i])}, "wdth" ${Math.round(25 + 126 * weight[i])}, "opsz" 144`;
      });
      ember?.draw(time, delta / 1000, (eye.x - rect.left) / rect.width, 1 - (eye.y - rect.top) / rect.height);
    };
    const onMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      moved = gsap.ticker.time;
    };
    const sizes = new ResizeObserver(() => ember?.resize());
    sizes.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    gsap.ticker.add(tick);
    return () => {
      alive = false;
      window.removeEventListener("site:open", load);
      window.removeEventListener("pointermove", onMove);
      gsap.ticker.remove(tick);
      sizes.disconnect();
      ember?.dispose();
    };
  }, []);

  return (
    <section id="hero" aria-labelledby="hero-title">
      <canvas ref={smokeRef} className="hero-smoke" aria-hidden="true" />
      <p className="label">{site.availability}</p>
      <h1 id="hero-title">
        <span className="sr-only">{site.heroName}, {site.title}</span>
        <span className="letters" ref={nameRef} aria-hidden="true">
          {[...site.heroName].map((letter, i) => <span key={i}>{letter}</span>)}
        </span>
        <span className="hero-role" aria-hidden="true">{site.title}</span>
      </h1>
      <div className="hero-foot">
        <p>{site.intro.map((line) => <span key={line}>{line} </span>)}</p>
        <div className="hero-buttons">
          <a href="#projects" className="btn btn-red">View my work <ArrowIcon /></a>
          <a href="#contact" className="btn btn-ghost">Contact me</a>
        </div>
      </div>
      <div id="robot-stage" className="robot-stage" aria-hidden="true">
        <canvas id="package" />
      </div>
    </section>
  );
}
