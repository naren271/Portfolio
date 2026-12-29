"use client";

import { useEffect, useRef } from "react";
import { gsap, motionOK } from "@/lib/motion";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH;

/** The 3D badge in Contact (see lib/idcard.ts): drag it, or tap it to turn it over. A real button, so the keyboard can turn it too. */
export default function Badge() {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = ref.current!;
    const canvas = button.querySelector("canvas")!;
    let alive = true;
    let stop = () => {};
    const start = async () => {
      const { createCard } = await import("@/lib/idcard");
      if (!alive) return;
      const card = createCard(canvas, `${BASE}/models/robot-light.webp`, `${BASE}/hero/naren-photo.webp`);
      const moving = motionOK();
      let aim: { x: number; y: number } | null = null;
      let visible = false;
      let dragging = false;
      card.resize();
      const tick = (time: number, delta: number) => void (visible && !document.hidden && card.update(time, delta / 1000, aim, moving));
      const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting && !visible) card.push(0.45);
        visible = e.isIntersecting;
      }, { threshold: 0.25 });
      io.observe(canvas);
      const ro = new ResizeObserver(() => card.resize());
      ro.observe(canvas);
      const onMove = (e: PointerEvent) => {
        const r = canvas.getBoundingClientRect();
        aim = { x: gsap.utils.clamp(-1, 1, ((e.clientX - r.left) / r.width) * 2 - 1), y: gsap.utils.clamp(-1, 1, ((e.clientY - r.top) / r.height) * 2 - 1) };
        if (dragging) card.drag(e.clientX);
      };
      const down = (e: PointerEvent) => {
        dragging = true;
        card.grab(e.clientX);
      };
      const up = () => {
        if (!dragging) return;
        dragging = false;
        card.drop();
      };
      const click = (e: MouseEvent) => void (e.detail === 0 && card.turn()); // from the keyboard
      gsap.ticker.add(tick);
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);
      button.addEventListener("pointerdown", down);
      button.addEventListener("click", click);
      stop = () => {
        gsap.ticker.remove(tick);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
        button.removeEventListener("pointerdown", down);
        button.removeEventListener("click", click);
        io.disconnect();
        ro.disconnect();
        card.dispose();
      };
    };
    // Built only when Contact comes near
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      start().catch(() => button.classList.add("flat")); // no WebGL: the card shows his name instead
    }, { rootMargin: "150% 0px" });
    near.observe(button);
    return () => {
      alive = false;
      near.disconnect();
      stop();
    };
  }, []);

  return (
    <button ref={ref} type="button" className="badge" aria-label="Naren's ID badge. Turn it over">
      <canvas />
    </button>
  );
}
