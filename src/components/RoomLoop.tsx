"use client";

import { useEffect, useRef } from "react";
import { motionOK } from "@/lib/motion";

const FILE = `${process.env.NEXT_PUBLIC_BASE_PATH}/work/film/living-loop`;

/** The AURELIA living room, drifting there and back without a seam. The still shows until the clip can play,
 *  and stays for reduced motion and data saver. */
export default function RoomLoop() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current!;
    const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!motionOK() || saveData) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) video.play().catch(() => {}); // not allowed: the still stays
        else video.pause();
      },
      { rootMargin: "200px" },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video ref={ref} src={`${FILE}.mp4`} poster={`${FILE}.webp`} width={1440} height={810} muted loop playsInline preload="none"
      role="img" aria-label="Living room from AURELIA: Waterfront Residences" />
  );
}
