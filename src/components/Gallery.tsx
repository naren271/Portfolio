"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, motionOK } from "@/lib/motion";
import { useLenis } from "./SmoothScroll";
import type { Media } from "@/data/work";

const ratio = (m: Media) => `${m.w} / ${m.h}`;
// Landscape pieces take the full row; square and portrait ones, and films marked half, sit two to a row
const isWide = (m: Media) => m.w / m.h > 1.15 && !(m.type === "youtube" && m.half);

/** YouTube loads only when played: shows the poster first, then swaps in the player. */
function YouTube({ m }: { m: Extract<Media, { type: "youtube" }> }) {
  const [play, setPlay] = useState(false);
  return play ? (
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${m.id}?autoplay=1&rel=0`}
      title={m.title}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  ) : (
    <button className="yt" onClick={() => setPlay(true)} aria-label={`Play video: ${m.title}`}>
      <Image src={m.poster} alt="" fill priority sizes="(min-width: 1280px) 1200px, 100vw" />
      <span className="yt-play" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </button>
  );
}

/** Plays muted on a loop while on screen, pauses when scrolled away. */
function Clip({ m }: { m: Extract<Media, { type: "video" }> }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    if (!motionOK()) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), {
      threshold: 0.25,
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={m.src} poster={m.poster} muted loop playsInline controls preload="metadata" />;
}

export default function Gallery({ media, title }: { media: Media[]; title: string }) {
  const root = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  const images = media.flatMap((m, i) => (m.type === "image" ? [i] : []));
  const [open, setOpen] = useState<number | null>(null); // index into `images`
  const isOpen = open !== null;

  useGSAP(
    () => {
      if (!motionOK()) return;
      gsap.utils.toArray<HTMLElement>(".g-item").forEach((el) =>
        gsap.from(el, {
          opacity: 0,
          y: 60,
          scale: 0.97,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        }),
      );
    },
    { scope: root },
  );

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((o) => (o === null ? o : (o + d + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (!isOpen) return;
    const panel = dialog.current!;
    const trigger = document.activeElement;
    panel.showModal();
    lenis?.stop();
    document.documentElement.classList.add("lb-open");
    return () => {
      panel.close();
      lenis?.start();
      document.documentElement.classList.remove("lb-open");
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, [isOpen, lenis]);

  const current = open === null ? null : media[images[open]];

  return (
    <div className="gallery" ref={root}>
      {media.map((m, i) => {
        const label = m.title || `${title} — ${i + 1}`;
        return (
          <figure key={i} className={`g-item${isWide(m) ? " wide" : ""}`}>
            <div className="g-frame" style={{ aspectRatio: ratio(m) }}>
              {m.type === "image" && (
                <button className="g-zoom" onClick={() => setOpen(images.indexOf(i))} aria-label={`Open ${label} full screen`}>
                  <Image
                    src={m.src}
                    alt={label}
                    fill
                    sizes={isWide(m) ? "(min-width: 1280px) 1200px, 100vw" : "(min-width: 900px) 600px, 100vw"}
                    priority={i === 0}
                  />
                </button>
              )}
              {m.type === "youtube" && <YouTube m={m} />}
              {m.type === "video" && <Clip m={m} />}
            </div>
            {m.title && <figcaption>{m.title}</figcaption>}
          </figure>
        );
      })}

      {current && current.type === "image" && (
        <dialog
          ref={dialog}
          className="lightbox"
          aria-label={current.title || title}
          onClick={close}
          onCancel={(event) => { event.preventDefault(); close(); }}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") step(1);
            if (event.key === "ArrowLeft") step(-1);
          }}
        >
          <div className="lb-img" onClick={(e) => e.stopPropagation()}>
            <Image key={current.src} src={current.src} alt={current.title || title} fill sizes="100vw" />
          </div>
          {images.length > 1 && <div className="lb-bar" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => step(-1)} aria-label="Previous image">←</button>
            <span>
              {open! + 1} / {images.length}
              {current.title && <em> · {current.title}</em>}
            </span>
            <button onClick={() => step(1)} aria-label="Next image">→</button>
          </div>}
          <button className="lb-close" onClick={close} aria-label="Close" autoFocus>
            ✕
          </button>
        </dialog>
      )}
    </div>
  );
}
