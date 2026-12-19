"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { works } from "@/data/work";
import { site } from "@/data/site";
import { gsap, motionOK } from "@/lib/motion";
import { ArrowIcon } from "@/components/Icons";

const two = (n: number) => String(n).padStart(2, "0");

/** One wide picture, then pairs of different widths. Each picture opens like a shutter when it is reached. */
export default function Projects() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!motionOK()) return;
      gsap.utils.toArray<HTMLElement>(".shot").forEach((shot, i) => {
        const trigger = { trigger: shot, start: "top 82%", once: true };
        const delay = window.innerWidth >= 900 && i % 2 === 0 && i > 0 ? 0.18 : 0; // the right one of a pair follows
        gsap.from(shot.querySelector(".shot-img"), { clipPath: "inset(100% 0% 0% 0% round 22px)", duration: 1.1, delay, ease: "power4.inOut", scrollTrigger: trigger });
        gsap.from(shot.querySelector(".shot-copy"), { y: 26, opacity: 0, duration: 0.7, delay: delay + 0.55, ease: "power3.out", scrollTrigger: trigger });
      });
    },
    { scope: root },
  );

  return (
    <section id="projects" className="sec" aria-labelledby="projects-title" ref={root}>
      <div className="sec-inner">
        <div className="sec-head">
          <h2 id="projects-title">Selected projects</h2>
          <p className="spaced">{site.projectsLead}</p>
        </div>
        <ol className="shots">
          {works.map((work, i) => (
            <li key={work.slug}>
              <Link href={`/work/${work.slug}`} className="shot" aria-label={`View project: ${work.title}`}>
                <div className="shot-img">
                  <Image src={work.cover} alt="" fill sizes={i ? "(min-width: 900px) 660px, 100vw" : "(min-width: 1264px) 1152px, 100vw"} loading="lazy" style={{ objectPosition: work.coverPosition }} />
                  <span className="shot-action">View project <ArrowIcon /></span>
                </div>
                <div className="shot-copy">
                  <span className="shot-count">{two(i + 1)}</span>
                  <div>
                    <h3>{work.title}</h3>
                    <p>{work.subtitle}</p>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ol>
        <p className="shots-more"><Link className="btn btn-ghost" href="/work">All projects <ArrowIcon /></Link></p>
      </div>
    </section>
  );
}
