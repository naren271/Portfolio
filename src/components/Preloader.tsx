"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "./SmoothScroll";
import { motionOK } from "@/lib/motion";
import { site } from "@/data/site";

// Set once the intro has played, so coming back to the home page from a project page skips it
let played = false;

/** Counts 0 → 100, then slides up and tells the page to play its intro. */
export default function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(() => played);
  const lenis = useLenis();
  const lenisRef = useRef(lenis);

  useEffect(() => {
    lenisRef.current = lenis;
    if (lenis && !done) lenis.stop();
  }, [lenis, done]);

  useEffect(() => {
    if (played) return;
    const html = document.documentElement;
    html.classList.add("loading");
    const dur = motionOK() ? 2200 : 200;
    const start = performance.now();
    let raf = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      setCount(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else
        timer = setTimeout(() => {
          played = true;
          setDone(true);
          html.classList.remove("loading");
          lenisRef.current?.start();
          setTimeout(() => {
            html.classList.add("loaded");
            window.dispatchEvent(new Event("preloader:done"));
          }, 250);
        }, 350);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, []);

  if (done && count === 0) return null; // intro already played on an earlier visit

  return (
    <div className={`loader${done ? " done" : ""}`} aria-hidden="true">
      <div className="loader-inner">
        <div className="loader-count">{count}</div>
        <div className={`loader-name${count > 30 ? " show" : ""}`}>{site.fullName}</div>
        <div className="loader-bar">
          <i style={{ width: `${count}%` }} />
        </div>
      </div>
    </div>
  );
}
