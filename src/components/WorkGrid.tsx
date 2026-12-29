"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, motionOK, ScrollTrigger } from "@/lib/motion";
import { listed, categories, inCategory } from "@/data/work";
import { ArrowIcon } from "@/components/Icons";
import XrWork from "@/components/XrWork";

/** The project collection: category filters, then the cards. With `lead`, the first three projects of "All" get large scenes of their own,
 *  and the XR clips follow the cards; the XR filter shows them alone. */
export default function WorkGrid({ lead = false }: { lead?: boolean }) {
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? listed : listed.filter((work) => inCategory(work, filter));

  const filters = lead ? ["All", categories[0], "XR", ...categories.slice(1)] : ["All", ...categories];

  const ref = useRef<HTMLDivElement>(null);
  const leads = lead && filter === "All" ? 3 : 0;

  // The lead pictures drift inside their frames while the page scrolls past
  useGSAP(
    () => {
      ScrollTrigger.refresh(); // the filter changed the length of the page
      if (!motionOK() || !window.matchMedia("(min-width: 900px)").matches) return;
      gsap.utils.toArray<HTMLElement>(".w-lead").forEach((card) => {
        const at = { trigger: card, start: "top bottom", end: "bottom top", scrub: true };
        gsap.fromTo(card.querySelector("img"), { yPercent: -5, scale: 1.12 }, { yPercent: 5, scale: 1.12, ease: "none", scrollTrigger: at });
      });
    },
    { scope: ref, dependencies: [filter], revertOnUpdate: true },
  );

  return (
    <div className="w-collection" ref={ref}>
      <div className="w-browse">
        <div className="w-filters" role="group" aria-label="Filter projects by category">
          {filters.map((category) => (
            <button key={category} aria-pressed={category === filter} onClick={() => setFilter(category)}>
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="w-grid" hidden={filter === "XR"}>
        {shown.map((work, i) => {
          const wide = i < leads;
          return (
            // No prefetch: the static export stores these files under another name than Next asks for; the failed prefetch could leave a blank page
            <Link key={work.slug} prefetch={false} href={`/work/${work.slug}`} className={wide ? `w-tile w-lead w-lead-${i}` : "w-tile"} aria-label={`View project: ${work.title}`}>
              <div className="w-img">
                <Image
                  src={work.cover}
                  alt=""
                  fill
                  loading={i < 4 ? "eager" : "lazy"}
                  sizes={wide ? "(min-width: 900px) 1340px, 100vw" : "(min-width: 768px) 700px, 100vw"}
                  style={{ objectPosition: work.coverPosition }}
                />
              </div>
              <div className="w-meta">
                <p className="p-cat">{filter === "All" ? work.category : filter}</p>
                <h3>{work.title}</h3>
                {wide && <p className="w-sub">{work.subtitle}</p>}
                <span className="btn btn-ghost shot-action">View project <ArrowIcon /></span>
              </div>
            </Link>
          );
        })}
      </div>
      {lead && <XrWork hidden={filter !== "All" && filter !== "XR"} />}
    </div>
  );
}
