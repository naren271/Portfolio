import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { works } from "@/data/work";

/** Every project as one big clickable image. The first one takes the full width. */
export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <h2 className="proj-title">Projects</h2>
        <div className="shots">
          {works.map((w, i) => (
            <Reveal key={w.slug} className="shot-cell">
              <Link href={`/work/${w.slug}`} className="shot">
                <div className="shot-img">
                  <Image
                    src={w.cover}
                    alt=""
                    fill
                    sizes={i === 0 ? "100vw" : "(min-width: 768px) 55vw, 100vw"}
                    style={{ objectPosition: w.coverPosition }}
                  />
                </div>
                <div className="shot-cap">
                  <h3>{w.title}</h3>
                  <p>{w.subtitle}</p>
                  <span>View project</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
