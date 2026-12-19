"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap, motionOK } from "@/lib/motion";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH;

/** The robot from The Last Delivery. It stands on the loading bar (wireframe, clay, materials), delivers a
 *  package on the home page, then stays in the corner of every page and looks at the pointer. */
export default function Robot() {
  const home = usePathname() === "/";
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pageRef = useRef<(isHome: boolean) => void>(() => {});
  const homeRef = useRef(home);
  const [count, setCount] = useState(0);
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
    const show = () => setOpen(true);
    // Slow connection or graphics card: open the page anyway, the robot drives in when it is ready
    let opened = !homeRef.current;
    const limit = setTimeout(() => {
      opened = true;
      show();
    }, opened ? 0 : 6000);

    import("@/lib/robot")
      .then(async ({ loadRobot, createRobot }) => {
        const files = await loadRobot(`${BASE}/models/last-delivery-robot.glb`, `${BASE}/models/robot-light.webp`);
        if (!alive) return;
        const robot = createRobot(canvas, files);
        clearTimeout(limit);
        const { pose } = robot;
        const stage = { v: 3 };
        let phase: "intro" | "deliver" | "rest" = "rest";
        let timeline: gsap.core.Timeline | undefined;
        let pointer: { x: number; y: number } | null = null;
        let away = false;

        const width = () => document.body.clientWidth; // without the scrollbar, also while the loader hides it
        const parcel = () => document.getElementById("package") as HTMLCanvasElement | null;
        const size = () => canvas.clientHeight / 1.4; // height of the robot in pixels
        /** Where it rests: in the empty margin beside the content. Small screens have none, so it half hides. */
        const corner = () => {
          const w = width();
          const x = w >= 1024 ? w - Math.min(Math.max(56, w / 2 - 576) / 2, 90) : away ? w + size() * 0.07 : w - 16 - size() * 0.27;
          return x * robot.unit;
        };
        const draw = (time = 0, dt = 1) => {
          robot.setStage(stage.v);
          const x = pose.x / robot.unit;
          const r = size();
          const headY = canvas.offsetTop + r * 0.58;
          const dx = pointer ? pointer.x - x : 0;
          const dy = pointer ? pointer.y - headY : 0;
          const aim = pointer && { yaw: Math.atan2(dx, r * 1.3), pitch: Math.atan2(dy, Math.hypot(dx, r * 1.3)) };
          robot.update(time, dt, aim);
          canvas.style.transform = `translateX(${x - canvas.clientWidth / 2}px)`;
        };
        const tick = (time: number, delta: number) => draw(time, delta / 1000);

        const rest = (duration: number) => {
          timeline?.kill();
          phase = "rest";
          gsap.killTweensOf(pose);
          const end = { x: corner(), yaw: -0.6, lean: 0, nod: 0, look: 0, idle: 1 };
          if (duration) gsap.to(pose, { ...end, duration, ease: "power2.out" });
          else Object.assign(pose, end);
          const p = parcel();
          if (p) robot.paintPackage(p);
        };
        const enter = () => {
          canvas.classList.remove("robot-intro");
          robot.resize();
          last = key();
          show();
          const p = parcel();
          const edge = (width() + size()) * robot.unit;
          if (!p || !moving || window.scrollY > 80) {
            pose.x = edge;
            draw(); // the package is photographed with the finished materials on
            rest(moving ? 1.6 : 0);
            return draw();
          }
          const r = p.getBoundingClientRect();
          robot.load(edge, (r.left + r.width / 2) * robot.unit);
          phase = "deliver";
          timeline = gsap.timeline().call(() => {
            timeline = robot.deliver(corner(), () => robot.paintPackage(p)).call(() => void (phase = "rest"));
          }, [], 0.9);
        };
        const isAway = () => !homeRef.current || window.scrollY > window.innerHeight * 0.4;
        const onScroll = () => {
          if (phase === "deliver" && window.scrollY > 80) rest(0.9); // no waiting: the package is simply there
          if (isAway() === away) return;
          away = !away;
          if (phase === "rest") gsap.to(pose, { x: corner(), duration: 0.7, ease: "power2.inOut", overwrite: "auto" });
        };
        const key = () => `${width()} ${canvas.clientHeight}`;
        let last = "";
        const onResize = () => {
          if (key() === last) return; // only the length of the page changed
          const first = !last;
          last = key();
          if (first) return;
          robot.resize();
          if (phase === "intro") pose.x = (width() / 2) * robot.unit;
          else rest(0);
          draw();
        };
        const onMove = (e: PointerEvent) => (pointer = { x: e.clientX, y: e.clientY });
        pageRef.current = () => {
          if (phase === "intro") return;
          away = isAway();
          rest(moving ? 0.9 : 0);
          if (!moving) draw();
        };

        away = isAway();
        if (opened || !moving) enter();
        else {
          phase = "intro";
          stage.v = 0;
          robot.resize();
          pose.x = (width() / 2) * robot.unit;
          timeline = gsap
            .timeline({ onComplete: enter })
            .to(stage, { v: 3, duration: 3.6, ease: "power1.inOut", onUpdate: () => setCount(Math.round((stage.v / 3) * 100)) })
            .fromTo(pose, { yaw: -1.1 }, { yaw: 0.5, duration: 3.6, ease: "sine.inOut" }, 0)
            .to(pose, { yaw: Math.PI / 2, duration: 0.45, ease: "power2.inOut" }, "+=0.15") // leaves for its delivery
            .to(pose, { lean: 0.14, duration: 0.4 }, "<0.15")
            .to(pose, { x: "+=9", duration: 0.7, ease: "power2.in" }, "<0.1")
            .to([canvas, ".loader"], { opacity: 0, duration: 0.35 }, ">-0.35")
            .set(canvas, { opacity: 1 });
        }

        const ro = new ResizeObserver(onResize); // also catches the scrollbar, which window "resize" does not
        ro.observe(document.documentElement);
        if (moving) {
          window.addEventListener("scroll", onScroll, { passive: true });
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
      .catch(() => {
        clearTimeout(limit);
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
        <div className="loader" role="progressbar" aria-label="Loading" aria-valuenow={count} data-lenis-prevent>
          <div className="loader-bar">
            <i style={{ transform: `scaleX(${count / 100})` }} />
          </div>
          <b>{count}</b>
        </div>
      )}
      <canvas ref={canvasRef} className={home && !open ? "robot robot-intro" : "robot"} aria-hidden="true" />
    </>
  );
}
