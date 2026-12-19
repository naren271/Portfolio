"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, motionOK } from "@/lib/motion";
import { works, categories } from "@/data/work";

/** All projects as tiles, with category filters. */
export default function WorkGrid() {
  const [filter, setFilter] = useState("All");
  const root = useRef<HTMLDivElement>(null);
  const shown = filter === "All" ? works : works.filter((w) => w.category === filter);

  useGSAP(
    () => {
      if (!motionOK()) return;
      gsap.from(".w-tile", { opacity: 0, y: 50, duration: 0.9, ease: "power3.out", stagger: 0.08 });
    },
    { scope: root, dependencies: [filter] },
  );

  return (
    <div ref={root}>
      <div className="w-filters" role="group" aria-label="Filter by category">
        {["All", ...categories].map((c) => (
          <button key={c} className={c === filter ? "on" : ""} aria-pressed={c === filter} onClick={() => setFilter(c)}>
            {c}
            <sup>{c === "All" ? works.length : works.filter((w) => w.category === c).length}</sup>
          </button>
        ))}
      </div>
      <div className="w-grid">
        {shown.map((w, i) => {
          const videos = w.media.filter((m) => m.type !== "image").length;
          const images = w.media.length - videos;
          return (
            <Link key={w.slug} href={`/work/${w.slug}`} className="w-tile">
              <div className="w-img">
                <Image src={w.cover} alt={w.title} fill priority={i < 3} sizes="(min-width: 1100px) 400px, (min-width: 700px) 50vw, 100vw" />
              </div>
              <div className="w-meta">
                <span className="p-cat">{w.category}</span>
                <h2>{w.title}</h2>
                <small>
                  {images} images{videos ? ` · ${videos} video${videos > 1 ? "s" : ""}` : ""}
                </small>
              </div>
              <span className="w-arrow" aria-hidden="true">↗</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
