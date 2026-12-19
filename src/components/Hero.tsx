"use client";

import { useEffect, useRef } from "react";
import { motionOK } from "@/lib/motion";
import { site } from "@/data/site";

const FILM = `${process.env.NEXT_PUBLIC_BASE_PATH}/work/aurelia/name-loop`;

/** First screen. The name is a window: Naren's own film plays inside the letters, and the pointer lights it up around them. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const film = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = root.current!;
    const video = film.current!;
    if (!motionOK()) return; // the still picture stays
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) video.play().catch(() => {}); // blocked by a battery saver: the still picture stays
      else video.pause();
    });
    io.observe(el);
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - r.left}px`);
      el.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    el.addEventListener("pointermove", move);
    return () => {
      io.disconnect();
      el.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <section id="hero" ref={root}>
      <video ref={film} className="hero-film" src={`${FILM}.mp4`} poster={`${FILM}.webp`} muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1} />
      <div className="hero-cover">
        <h1>
          <span className="sr-only">{site.fullName}, {site.title}</span>
          <span aria-hidden="true">{site.heroName}</span>
        </h1>
      </div>
      <div className="hero-foot">
        <div className="hero-copy">
          <p className="hero-role" aria-hidden="true">{site.title}</p>
          <p>{site.intro}</p>
        </div>
        <div className="hero-ctas">
          <a href="#contact" className="btn btn-ghost">Contact me</a>
          <a href="#projects" className="btn btn-ember">View my work</a>
        </div>
        <canvas id="package" aria-hidden="true" />
      </div>
    </section>
  );
}
