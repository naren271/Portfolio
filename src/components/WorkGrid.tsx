"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { works, categories } from "@/data/work";
import { ArrowIcon } from "@/components/Icons";

export default function WorkGrid() {
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? works : works.filter((work) => work.category === filter);

  return (
    <>
      <div className="w-filters" role="group" aria-label="Filter by category">
        {["All", ...categories].map((category) => (
          <button key={category} aria-pressed={category === filter} onClick={() => setFilter(category)}>
            {category}
            <sup>{category === "All" ? works.length : works.filter((work) => work.category === category).length}</sup>
          </button>
        ))}
      </div>
      <div className="w-grid">
        {shown.map((work, i) => (
          <Link key={work.slug} href={`/work/${work.slug}`} className="w-tile" aria-label={`View project: ${work.title}`}>
            <div className="w-img">
              <Image src={work.cover} alt="" fill priority={i < 2} sizes="(min-width: 1100px) 400px, (min-width: 700px) 50vw, 100vw" style={{ objectPosition: work.coverPosition }} />
            </div>
            <div className="w-meta">
              <p className="p-cat">{work.category}</p>
              <h2>{work.title}</h2>
              <span className="btn btn-ghost shot-action">View project <ArrowIcon /></span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
