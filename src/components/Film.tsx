"use client";

import { useEffect, useRef } from "react";
import { gsap, motionOK } from "@/lib/motion";
import { CUES, opening } from "@/lib/opening";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH;

/** The film behind the home page (see lib/film.ts). It stays in place while the sections scroll over it; every element with
 *  data-shot starts the next shot, in page order. The pointer, or the finger, turns his head.
 *  Reduced motion: no camera moves, one still shot per section. Without WebGL the opening picture stays. */
export default function Film() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const canvas = root.querySelector("canvas")!;
    const [left, right, all] = [".fs-left", ".fs-right", ".fs-all"].map((s) => root.querySelector<HTMLElement>(s)!);
    const scenes = [...document.querySelectorAll<HTMLElement>("[data-shot]")];
    const cover = document.querySelector<HTMLElement>(".w-collection"); // solid: nothing behind it needs drawing
    const moving = motionOK();
    let alive = true;
    let stop = () => {};

    /** Whole numbers are finished shots. A move runs while the next section rises from the bottom of the window to near its top. */
    const place = () => {
      const h = window.innerHeight;
      let p = 0;
      for (const scene of scenes.slice(1)) p += gsap.utils.clamp(0, 1, (h - scene.getBoundingClientRect().top) / (h * 0.86));
      return moving ? p : Math.round(p);
    };
    /** Phones: the words pass over him, so the picture darkens once they reach him. */
    const veil = () => {
      if (window.innerWidth >= 900) return 0;
      const h = window.innerHeight;
      let dark = 0;
      for (const scene of scenes.slice(1)) {
        if (scene.classList.contains("hold")) continue; // its words never reach his face
        const r = scene.getBoundingClientRect();
        if (r.bottom > h * 0.4) dark = Math.max(dark, gsap.utils.clamp(0, 1, (h * 0.05 - r.top) / (h * 0.45)) * gsap.utils.clamp(0, 1, (r.bottom - h * 0.4) / (h * 0.4)));
      }
      return dark * 0.62;
    };
    const covered = () => {
      if (!cover) return false;
      const r = cover.getBoundingClientRect();
      return r.top < -window.innerHeight * 0.3 && r.bottom > window.innerHeight;
    };

    import("@/lib/film")
      .then(async ({ loadFilm, createFilm }) => {
        const files = await loadFilm(`${BASE}/models/naren.glb`, `${BASE}/models/robot-light.webp`, `${BASE}/hero`);
        if (!alive) return;
        const film = createFilm(canvas, files);
        film.resize();
        let pointer: { x: number; y: number } | null = null;
        let seen = -99;
        const draw = (time = 0, dt = 1) => {
          let aim = null;
          if (pointer && time - seen < 8) {
            const eyes = film.eyes();
            const reach = canvas.clientHeight * 0.55;
            const dx = gsap.utils.clamp(-reach * 2.4, reach * 2.4, pointer.x - eyes.x);
            const dy = pointer.y - eyes.y;
            aim = { yaw: Math.atan2(dx, reach), pitch: Math.atan2(dy, Math.hypot(dx, reach)) };
          }
          const shade = film.update(time, Math.min(dt, 0.1), place(), aim, moving);
          const foot = window.innerWidth < 900 ? gsap.utils.clamp(0, 1, place()) * 0.95 : 0; // phones: the lower half darkens under the words
          const soft = shade.blur > 0.15;
          if (soft || canvas.style.filter) {
            canvas.style.filter = soft ? `blur(${shade.blur.toFixed(2)}px)` : "";
            canvas.style.transform = soft ? `scale(${(1 + shade.blur * 0.006).toFixed(4)})` : ""; // keeps the soft edges outside the window
          }
          left.style.opacity = Math.max(shade.left, foot).toFixed(3);
          right.style.opacity = shade.right.toFixed(3);
          all.style.opacity = Math.max(shade.all, veil()).toFixed(3);
        };
        // Under 40 frames a second for a while: a little less sharp, but smooth
        let slow = 0;
        const tick = (time: number, delta: number) => {
          if (document.hidden || covered()) return;
          if (!opening.played) {
            if (film.time < Infinity) opening.tick(film.time);
            else opening.finish();
          }
          slow = delta > 25 && delta < 400 ? slow + 1 : Math.max(0, slow - 0.5);
          if (slow > 45) slow = film.lighten() ? 0 : -1e9;
          draw(time, delta / 1000);
        };
        const onMove = (e: PointerEvent) => {
          pointer = { x: e.clientX, y: e.clientY };
          seen = gsap.ticker.time;
        };
        const still = () => draw();
        const ro = new ResizeObserver(() => {
          film.resize();
          draw(moving ? gsap.ticker.time : 0, moving ? 0.016 : 1);
        });
        ro.observe(canvas);
        // The opening belongs to a visit that starts at the top
        const show = moving && !opening.played && window.scrollY < window.innerHeight * 0.2 && !window.location.hash;
        if (show) film.open();
        draw();
        if (show) opening.start();
        else opening.finish();
        root.classList.add("on");
        if (moving) {
          gsap.ticker.add(tick);
          window.addEventListener("pointermove", onMove, { passive: true });
          window.addEventListener("pointerdown", onMove, { passive: true });
        } else window.addEventListener("scroll", still, { passive: true });
        stop = () => {
          gsap.ticker.remove(tick);
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerdown", onMove);
          window.removeEventListener("scroll", still);
          ro.disconnect();
          film.dispose();
        };
      })
      .catch(() => {
        root.classList.add("still"); // no WebGL or no model: the finished picture instead
        opening.finish();
      });
    const limit = setTimeout(() => void (opening.time < 0 && opening.tick(CUES.words)), 6000); // a very slow connection: at least the words

    return () => {
      alive = false;
      clearTimeout(limit);
      stop();
    };
  }, []);

  return (
    <div className="film" ref={ref} aria-hidden="true">
      <link rel="preload" as="fetch" crossOrigin="anonymous" href={`${BASE}/models/naren.glb`} /> {/* he is on his way before the scripts run */}
      <picture>
        <source media="(prefers-reduced-motion: reduce) and (max-aspect-ratio: 9/10)" srcSet={`${BASE}/hero/front-tall.webp`} />
        <source media="(prefers-reduced-motion: reduce)" srcSet={`${BASE}/hero/front.webp`} />
        <source media="(max-aspect-ratio: 9/10)" srcSet={`${BASE}/hero/above-tall.webp`} />
        <img src={`${BASE}/hero/above.webp`} alt="" fetchPriority="high" />
      </picture>
      <div className="film-still" style={{ backgroundImage: `url(${BASE}/hero/front.webp)` }} />
      <canvas />
      <i className="fs-left" />
      <i className="fs-right" />
      <i className="fs-all" />
    </div>
  );
}
