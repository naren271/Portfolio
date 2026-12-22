"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap, motionOK } from "@/lib/motion";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH;

/** The robot from The Last Delivery. On each full load of the home page it builds itself above the loading bar (wireframe, clay,
 *  materials) while the count runs 1 to 100, rolls out to the right, then rolls into the hero, drops the Unity badge once
 *  and waits in the corner of every page, looking at the pointer. */
export default function Robot() {
  const home = usePathname() === "/";
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pageRef = useRef<(isHome: boolean) => void>(() => {});
  const homeRef = useRef(home);
  const skipRef = useRef<() => void>(() => {});
  const [count, setCount] = useState(1);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    homeRef.current = home;
    pageRef.current(home);
  }, [home]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const moving = motionOK();
    let cleanup = () => {};
    let alive = true;
    const show = () => {
      skipRef.current = () => {};
      setOpen(true);
    };
    // The loader plays only on a full load of the home page at the top, with motion allowed. Back to the home page
    // (which may reload it, see SmoothScroll), an #anchor, another page or reduced motion: straight to the page.
    const back = !!sessionStorage.getItem("home-back");
    let opened = !homeRef.current || !moving || back || !!window.location.hash;
    // Slow connection or no WebGL: open the page anyway; the robot drives in when it is ready
    const limit = setTimeout(() => {
      opened = true;
      show();
    }, opened ? 0 : 6000);

    import("@/lib/robot")
      .then(async ({ loadRobot, createRobot }) => {
        const files = await loadRobot(`${BASE}/models/last-delivery-robot.glb`, `${BASE}/models/robot-light.webp`);
        if (!alive) return;
        const robot = createRobot(canvas, files);
        const { pose } = robot;
        const stage = { v: 3 };
        let phase: "intro" | "deliver" | "rest" = "rest";
        let timeline: gsap.core.Timeline | undefined;
        let pointer: { x: number; y: number } | null = null;
        let delivered = false;
        let floor = 0; // where it stands on the first screen, or in the corner of other pages
        let small = { size: 1, floor: 0 }; // the corner robot, which fits in the page margin
        let shown = 0; // 0: as on the first screen, 1: the small corner robot
        let follow = 0; // 1: moves with the page, only while it delivers

        const narrow = window.matchMedia("(max-width: 430px)");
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
          robot.setStage(stage.v);
          const home = phase !== "intro" && Boolean(parcel());
          const ease = moving ? 1 - Math.exp(-dt * 16) : 1;
          const goal = home && phase === "rest" ? gsap.utils.clamp(0, 1, window.scrollY / (window.innerHeight * (narrow.matches ? 0.1 : 0.2))) : 0;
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
          const feet = phase === "intro" ? canvas.offsetTop + full * 1.3 : floor + y;
          const dx = pointer ? pointer.x - x : 0;
          const dy = pointer ? pointer.y - (feet - r * 0.72) : 0;
          const aim = pointer && { yaw: Math.atan2(dx, r * 1.3), pitch: Math.atan2(dy, Math.hypot(dx, r * 1.3)) };
          robot.update(time, dt, aim);
          canvas.style.transform = `translate(${x - canvas.clientWidth / 2}px, ${y}px) scale(${scale})`;
        };
        const tick = (time: number, delta: number) => draw(time, delta / 1000);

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
          if (!p || delivered || !moving || scrolledOn()) {
            rest();
            shown = p && scrolledOn() ? 1 : 0;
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
        const enter = () => {
          clearTimeout(limit);
          gsap.killTweensOf(stage);
          stage.v = 3;
          canvas.classList.remove("robot-intro");
          gsap.set(canvas, { opacity: 1 });
          show();
          last = key();
          phase = "rest";
          settle();
          last = key();
        };
        const onScroll = () => {
          if (phase === "deliver" && scrolledOn()) {
            // The visitor is already leaving: put the package down and roll to the corner
            const x = pose.x;
            rest();
            gsap.fromTo(pose, { x, yaw: Math.PI / 2 }, { x: corner(), yaw: -0.6, duration: 0.9, ease: "power2.out" });
          }
          if (!moving && phase !== "intro") draw();
        };
        const key = () => `${width()} ${canvas.clientHeight}`;
        let last = "";
        const onResize = () => {
          if (phase !== "intro") place();
          if (key() === last) return; // only the length of the page changed
          const first = !last;
          last = key();
          if (first) return;
          robot.resize();
          if (phase === "intro") pose.x = (width() / 2) * robot.unit;
          else rest();
          draw();
        };
        const onMove = (e: PointerEvent) => (pointer = { x: e.clientX, y: e.clientY });
        pageRef.current = () => {
          delivered = false; // each visit to the home page gets its delivery
          if (phase !== "intro") settle();
        };

        if (opened) enter();
        else {
          clearTimeout(limit); // the robot is here: the loader now ends with its exit, not the safety timer
          phase = "intro";
          stage.v = 0;
          robot.unload();
          robot.resize();
          pose.x = (width() / 2) * robot.unit;
          timeline = gsap
            .timeline({ onComplete: enter })
            .to(stage, { v: 3, duration: 3.6, ease: "power1.inOut", onUpdate: () => setCount(Math.max(1, Math.round((stage.v / 3) * 100))) })
            .fromTo(pose, { yaw: -1.1 }, { yaw: 0.5, duration: 3.6, ease: "sine.inOut" }, 0)
            .to(pose, { yaw: Math.PI / 2, duration: 0.45, ease: "power2.inOut" }, "+=0.15") // turns right and leaves
            .to(pose, { lean: 0.14, duration: 0.4 }, "<0.15")
            .to(pose, { x: "+=9", duration: 0.7, ease: "power2.in" }, "<0.1")
            .to(".loader-bg", { xPercent: -14, duration: 0.95, ease: "power3.in" }, "<-0.25") // the ground rushes past as it leaves
            .to([canvas, ".loader", ".loader-bg"], { opacity: 0, duration: 0.35 }, ">-0.35");
          skipRef.current = () => timeline?.progress(1);
        }
        const skip = () => skipRef.current();
        window.addEventListener("keydown", skip);
        window.addEventListener("wheel", skip, { passive: true });
        window.addEventListener("touchmove", skip, { passive: true });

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
          window.removeEventListener("keydown", skip);
          window.removeEventListener("wheel", skip);
          window.removeEventListener("touchmove", skip);
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerdown", onMove);
          gsap.ticker.remove(tick);
          robot.dispose();
        };
      })
      .catch(() => {
        clearTimeout(limit);
        canvas.classList.remove("robot-intro");
        show(); // no WebGL or no model: the site works without the robot
      });

    return () => {
      alive = false;
      clearTimeout(limit);
      cleanup();
      pageRef.current = () => {};
    };
  }, []);

  return (
    <>
      {home && !open && (
        <>
          <div className="loader-bg" aria-hidden="true">
            <i className="lb-wall" />
            <div className="lb-floor"><i /></div>
            <i className="lb-trail" />
          </div>
          <div className="loader" role="progressbar" aria-label="Loading" aria-valuemin={1} aria-valuemax={100} aria-valuenow={count} data-lenis-prevent>
            <div className="loader-bar">
              <i style={{ transform: `scaleX(${count / 100})` }} />
            </div>
            <b>{count}</b>
          </div>
          <button type="button" className="skip-intro" onClick={() => skipRef.current()}>
            Skip intro
          </button>
        </>
      )}
      <div className="robot-layer" aria-hidden="true">
        <canvas ref={canvasRef} className="robot robot-intro" />
      </div>
    </>
  );
}
