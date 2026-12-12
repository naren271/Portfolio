"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, motionOK } from "@/lib/motion";
import ScrollFloat from "./ScrollFloat";
import Reveal from "./Reveal";
import { GitHubIcon } from "./Icons";
import { site, type Project } from "@/data/site";
import { works } from "@/data/work";

function ProjectCard({ p, index, total }: { p: Project; index: number; total: number }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!motionOK()) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 85%", once: true } });
      tl.from(ref.current, { opacity: 0, y: 70, duration: 1.1, ease: "power3.out" })
        .from(".card-info", { opacity: 0, x: -45, duration: 1, ease: "power3.out" }, 0.2)
        .from(".card-shot", { opacity: 0, x: 45, duration: 1, ease: "power3.out" }, 0.3);
    },
    { scope: ref },
  );

  const num = (n: number) => String(n).padStart(2, "0");

  return (
    <article className="card" ref={ref}>
      <div className="blob a" />
      <div className="blob b" />
      <div className="shine" />
      <div className="card-grid">
        <div className="card-info">
          <div className="card-top">
            {p.github && (
              <a href={p.github} className="gh" aria-label={`${p.title} on GitHub`} target="_blank" rel="noopener noreferrer">
                <GitHubIcon />
              </a>
            )}
            <Link href={`/work/${p.slug}`} className="live">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2L24 22H0L12 2z" />
              </svg>
              View Project
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M7 17L17 7M17 7H8M17 7v9" />
              </svg>
            </Link>
            <span className="p-num">
              {num(index + 1)} / {num(total)}
            </span>
          </div>
          <div>
            <span className="p-cat">{p.category}</span>
            <h3>{p.title}</h3>
          </div>
          <p>{p.description}</p>
          <div className="chips">
            {p.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
        <div className="card-shot">
          <div className="browser">
            <div className="bar">
              <i />
              <i />
              <i />
            </div>
            <div className={`screen ${p.accent}`}>
              {p.image ? (
                <Image
                  src={p.image}
                  alt={`${p.title} — ${p.category}`}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  style={{ objectPosition: p.imagePosition ?? "center" }}
                />
              ) : (
                p.title
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <div className="proj-head">
          <ScrollFloat>Selected Projects</ScrollFloat>
          <Reveal as="p">{site.projectsLead}</Reveal>
        </div>
        <div className="cards">
          {site.projects.map((p, i) => (
            <ProjectCard key={p.title} p={p} index={i} total={site.projects.length} />
          ))}
        </div>
        <Reveal className="all-work">
          <Link href="/work" className="btn btn-ember">
            <span className="circle">↗</span>
            View all {works.length} projects
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
