"use client";

import { useEffect, useRef } from "react";
import { gsap, motionOK } from "@/lib/motion";
import type { TileSpec } from "@/lib/tiles";

// Badge, glow colour and resting tilt per tile, in the order of the anchors in Hero
const looks: Omit<TileSpec, "anchor">[] = [
  { name: "unreal", glow: "#2f66ff", tilt: [-0.3, -0.42, 0.2] },
  { name: "painter", glow: "#3f8f1c", tilt: [-0.28, 0.44, -0.2] },
  { name: "blender", glow: "#ff7a1a", tilt: [-0.34, 0.42, 0.16] },
];

/** Puts real 3D tiles on the hero's tile anchors. Without WebGL the CSS tiles stay. Reduced motion: still tiles. */
export default function HeroTiles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const hero = canvas.closest("#hero") as HTMLElement;
    const anchors = [...hero.querySelectorAll<HTMLElement>(".float")];
    let alive = true;
    let stop = () => {};

    import("@/lib/tiles")
      .then(({ createTiles }) => {
        if (!alive) return;
        const tiles = createTiles(canvas, anchors.map((anchor, i) => ({ anchor, ...looks[i] })));
        hero.classList.add("tiles-3d"); // hides the CSS tiles; their anchors keep their place
        const moving = motionOK();
        tiles.measure();
        tiles.draw(0);
        let visible = true;
        const tick = (time: number) => void (visible && tiles.draw(time));
        const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
        io.observe(hero);
        const ro = new ResizeObserver(() => {
          tiles.measure();
          tiles.draw(moving ? gsap.ticker.time : 0);
        });
        ro.observe(canvas);
        if (moving) gsap.ticker.add(tick);
        stop = () => {
          gsap.ticker.remove(tick);
          io.disconnect();
          ro.disconnect();
          hero.classList.remove("tiles-3d");
          tiles.dispose();
        };
      })
      .catch(() => {}); // no WebGL: the CSS tiles stay

    return () => {
      alive = false;
      stop();
    };
  }, []);

  return <canvas ref={ref} className="hero-tiles" />;
}
