"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, motionOK } from "@/lib/motion";
import { ArrowIcon } from "./Icons";

const ROOM = `${process.env.NEXT_PUBLIC_BASE_PATH}/work/film/living`;

/** A window onto the Aurelia living room grows until it fills the screen, then the text appears. */
export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!motionOK()) return; // a still picture with the text on it
      const section = root.current!;
      section.dataset.scrolling = "";
      const video = section.querySelector("video")!;
      const start = window.innerWidth < 900 ? "inset(32% 10% 32% 10% round 20px)" : "inset(26% 31% 26% 31% round 24px)";
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            onUpdate: ({ progress }) => {
              if (progress > 0.15 && video.paused && !video.ended) video.play().catch(() => {}); // blocked: the still stays
            },
            onToggle: ({ isActive }) => void (isActive || video.pause()),
          },
        })
        .fromTo(".about-view", { clipPath: start }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 0.5 })
        .fromTo(video, { scale: 1.25 }, { scale: 1, duration: 0.5 }, 0)
        .to(".about-title span:first-child", { xPercent: -130, opacity: 0, duration: 0.42 }, 0)
        .to(".about-title span:last-child", { xPercent: 130, opacity: 0, duration: 0.42 }, 0)
        .fromTo(".about-shade", { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.45)
        .fromTo(".about-text", { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.15 }, 0.52)
        .to({}, { duration: 0.25 });
    },
    { scope: root },
  );

  return (
    <section id="about" className="about" aria-labelledby="about-title" ref={root}>
      <div className="about-stage">
        <div className="about-view" aria-hidden="true">
          <video src={`${ROOM}.mp4`} poster={`${ROOM}.webp`} muted playsInline preload="metadata" tabIndex={-1} />
          <div className="about-shade" />
        </div>
        <h2 id="about-title" className="about-title"><span>About</span> <span>Me</span></h2>
        <div className="about-text">
          <p className="label" aria-hidden="true">About Me</p>
          <p className="about-lead">If a scene feels flat, I can&rsquo;t leave it alone.</p>
          <p className="about-copy">
            I&rsquo;m Naren, a 3D artist. I look at the lighting, then the scale, then what would make the space feel lived in.
            I build architecture, environments and products, and I led 3D asset work for XR training at Next XR India. Most of it
            starts in Blender.
          </p>
          <a href="#contact" className="btn btn-ghost">Contact me <ArrowIcon /></a>
        </div>
      </div>
    </section>
  );
}
