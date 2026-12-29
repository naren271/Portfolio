"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { opening } from "@/lib/opening";
import { gsap, motionOK } from "@/lib/motion";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH;

/** The robot from The Last Delivery. The page never waits for it: once loaded it rolls into the hero, drops the Unity badge once
 *  and waits in the corner of every page, looking at the pointer. */
export default function Robot() {
  const home = usePathname() === "/";
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pageRef = useRef<(isHome: boolean) => void>(() => {});
  const homeRef = useRef(home);

  useEffect(() => {
    homeRef.current = home;
    pageRef.current(home);
  }, [home]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const moving = motionOK();
    let cleanup = () => {};
    let alive = true;
    import("@/lib/robot")
      .then(async ({ loadRobot, createRobot }) => {
        const files = await loadRobot(`${BASE}/models/last-delivery-robot.glb`, `${BASE}/models/robot-light.webp`);
        if (homeRef.current) await opening.done; // it rolls in once the opening is over
        if (!alive) return;
        const robot = createRobot(canvas, files);
        const { pose } = robot;
        let phase: "deliver" | "rest" = "rest";
        let timeline: gsap.core.Timeline | undefined;
        let pointer: { x: number; y: number } | null = null;
        let delivered = false;
        let floor = 0; // where it stands on the first screen, or in the corner of other pages
        let small = { size: 1, floor: 0 }; // the corner robot, which fits in the page margin
        let shown = 0; // 0: as on the first screen, 1: the small corner robot
        let follow = 0; // 1: moves with the page, only while it delivers

        const narrow = window.matchMedia("(max-width: 899px)"); // phones: always the small one in the corner, clear of the title
        const width = () => document.body.clientWidth; // without the scrollbar, also while the loader hides it
        const parcel = () => document.getElementById("package") as HTMLCanvasElement | null;
        const size = () => canvas.clientHeight / 1.4; // height of the robot in pixels
        const scrolledOn = () => window.scrollY > window.innerHeight * 0.25;
        const corner = () => (parcel() ? width() - size() * 0.7 : width() - small.size * 0.53) * robot.unit;
        /** Reads both sizes and floors from the CSS. The canvas floor is 0.1 robot above its bottom edge. */
        const place = () => {
          const ground = () => canvas.offsetTop + size() * 1.3;
          const p = parcel();
          canvas.classList.remove("robot-hero");
          canvas.style.top = "";
          small = { size: size(), floor: ground() };
          floor = small.floor;
          if (!p) return;
          canvas.classList.add("robot-hero");
          floor = p.offsetTop + p.offsetHeight;
          canvas.style.top = `${floor - size() * 1.3}px`;
          p.style.transform = `translateY(${size() * 0.1}px)`;
        };
        const draw = (time = 0, dt = 1) => {
          robot.setStage(3);
          const home = Boolean(parcel());
          const ease = moving ? 1 - Math.exp(-dt * 16) : 1;
          const goal = home && phase === "rest" && narrow.matches ? 1 : home && phase === "rest" ? gsap.utils.clamp(0, 1, window.scrollY / (window.innerHeight * 0.2)) : 0;
          shown += (goal - shown) * ease;
          follow += ((phase === "deliver" ? 1 : 0) - follow) * ease;
          // First smaller and to the edge, then down, so the buttons can pass it on a phone
          const shrink = gsap.parseEase("sine.inOut")(Math.min(1, shown * 2));
          const down = gsap.parseEase("sine.inOut")(Math.max(0, shown * 2 - 1));
          const full = size();
          const scale = gsap.utils.interpolate(1, small.size / full, shrink);
          const x = pose.x / robot.unit + (full * 0.7 - small.size * 0.53) * shrink;
          const y = (small.floor - floor) * down - window.scrollY * follow;
          const r = full * scale;
          const feet = floor + y;
          const dx = pointer ? pointer.x - x : 0;
          const dy = pointer ? pointer.y - (feet - r * 0.72) : 0;
          const aim = pointer && { yaw: Math.atan2(dx, r * 1.3), pitch: Math.atan2(dy, Math.hypot(dx, r * 1.3)) };
          robot.update(time, dt, aim);
          canvas.style.transform = `translate(${x - canvas.clientWidth / 2}px, ${y}px) scale(${scale})`;
        };
        // Small and waiting in its corner it needs only half the frames
        let owed = 0;
        const tick = (time: number, delta: number) => {
          owed += delta / 1000;
          if (document.hidden || (phase === "rest" && shown > 0.995 && owed < 0.03)) return;
          draw(time, owed);
          owed = 0;
        };

        const rest = () => {
          timeline?.kill();
          phase = "rest";
          gsap.killTweensOf(pose);
          Object.assign(pose, { x: corner(), yaw: -0.6, lean: 0, nod: 0, look: 0, idle: moving ? 1 : 0 });
          const p = parcel();
          if (p) robot.paintPackage(p); // also takes it off the robot
          else robot.unload();
        };
        /** Takes its place on this page. At the top of the home page it brings the package first. */
        const settle = () => {
          place();
          robot.resize();
          shown = follow = 0;
          draw(); // the package is photographed with the finished materials on
          const p = parcel();
          if (!p || delivered || !moving || narrow.matches || scrolledOn()) {
            rest();
            shown = p && (narrow.matches || scrolledOn()) ? 1 : 0;
          } else {
            timeline?.kill();
            const r = p.getBoundingClientRect();
            robot.load((width() + size() * 0.6) * robot.unit, (r.left + r.width / 2) * robot.unit);
            p.width = 0; // no package on the floor yet
            phase = "deliver";
            follow = 1;
            timeline = robot.deliver(corner(), () => robot.paintPackage(p)).timeScale(1.25).call(() => void (phase = "rest"));
          }
          delivered = true;
          draw();
        };
        const onScroll = () => {
          if (phase === "deliver" && scrolledOn()) {
            // The visitor is already leaving: put the package down and roll to the corner
            const x = pose.x;
            rest();
            gsap.fromTo(pose, { x, yaw: Math.PI / 2 }, { x: corner(), yaw: -0.6, duration: 0.9, ease: "power2.out" });
          }
          if (!moving) draw();
        };
        const key = () => `${width()} ${canvas.clientHeight}`;
        let last = "";
        const onResize = () => {
          place();
          if (key() === last) return; // only the length of the page changed
          const first = !last;
          last = key();
          if (first) return;
          robot.resize();
          rest();
          draw();
        };
        const onMove = (e: PointerEvent) => (pointer = { x: e.clientX, y: e.clientY });
        pageRef.current = () => {
          delivered = false; // each visit to the home page gets its delivery
          settle();
        };

        canvas.classList.remove("robot-waiting");
        settle();
        last = key();

        const ro = new ResizeObserver(onResize); // also catches the scrollbar, which window "resize" does not
        ro.observe(document.documentElement);
        window.addEventListener("scroll", onScroll, { passive: true });
        if (moving) {
          window.addEventListener("pointermove", onMove, { passive: true });
          window.addEventListener("pointerdown", onMove, { passive: true });
          gsap.ticker.add(tick);
        }
        cleanup = () => {
          timeline?.kill();
          gsap.killTweensOf(pose);
          ro.disconnect();
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerdown", onMove);
          gsap.ticker.remove(tick);
          robot.dispose();
        };
      })
      .catch(() => {}); // no WebGL or no model: the site works without the robot

    return () => {
      alive = false;
      cleanup();
      pageRef.current = () => {};
    };
  }, []);

  return (
    <div className="robot-layer" aria-hidden="true">
      <canvas ref={canvasRef} className="robot robot-waiting" />
    </div>
  );
}
