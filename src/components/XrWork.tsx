"use client";

import { useEffect, useRef, useState } from "react";
import { motionOK } from "@/lib/motion";
import { xr } from "@/data/xr";

const DIR = `${process.env.NEXT_PUBLIC_BASE_PATH}/work/xr/`;

/** The combined reel: a cover with a play button in the middle. The player's own controls come with the first play; the cover returns at the end. */
function Reel() {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  return (
    <div className="xr-reel">
      <video ref={ref} src={`${DIR}${xr.reel}.mp4`} poster={`${DIR}${xr.cover}`} width={1920} height={1080} controls={on} playsInline preload="none" aria-label="XR reel: all projects in one video"
        onPlay={() => setOn(true)}
        onEnded={() => { setOn(false); ref.current!.load(); }} />
      {!on && (
        <button className="yt" onClick={() => { setOn(true); ref.current!.play().catch(() => {}); }} aria-label="Play the XR reel">
          <span className="yt-play" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}

/** The XR part of the Portfolio: the combined reel across the top, then every project playing its own clip on loop.
 *  A clip loads when it comes near the screen and rests when it leaves. Reduced motion and data saver: stills with a play button. */
export default function XrWork({ hidden = false }: { hidden?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const clips = [...ref.current!.querySelectorAll<HTMLVideoElement>(".xr-grid video")];
    const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!motionOK() || saveData) {
      clips.forEach((clip) => (clip.controls = true));
      return;
    }
    const inView = new Set<HTMLVideoElement>();
    const play = (clip: HTMLVideoElement) => {
      clip.muted = true;
      clip.play().catch(() => {}); // not allowed: the still stays
    };
    const io = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        const clip = target as HTMLVideoElement;
        if (isIntersecting) {
          inView.add(clip);
          play(clip);
        } else {
          inView.delete(clip);
          clip.pause();
        }
      }
    }, { threshold: 0.15 });
    clips.forEach((clip) => io.observe(clip));
    // Phones pause clips when the visitor switches away; start them again on return
    const back = () => { if (!document.hidden) inView.forEach(play); };
    document.addEventListener("visibilitychange", back);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", back);
    };
  }, []);

  return (
    <div id="xr" className="xr" ref={ref} hidden={hidden} role="group" aria-labelledby="xr-title">
      <h3 id="xr-title" data-letters>{xr.title}</h3>
      <p className="lead" data-rise>{xr.lead}</p>
      <Reel />
      <ul className="xr-grid">
        {xr.projects.map((project) => (
          <li key={project.file}>
            <video src={`${DIR}project-${project.file}.mp4`} poster={`${DIR}project-${project.file}.jpg`} width={720} height={960} muted loop playsInline preload="none" aria-label={`${project.kind}: ${project.title}`} />
            <p className="p-cat">{project.kind}</p>
            <h4>{project.title}</h4>
          </li>
        ))}
      </ul>
    </div>
  );
}
