import Reveal from "./Reveal";
import { site } from "@/data/site";

/** "What I Do" — Naren's disciplines and tools. */
export default function Experience() {
  return (
    <section id="expertise" className="sec">
      <div className="topline" />
      <div className="ember-blur" />
      <div className="sec-inner">
        <Reveal>
          <div className="eyebrow">Expertise</div>
          <h2>What I Do</h2>
          <p className="sec-lead">The disciplines and tools behind every frame.</p>
        </Reveal>
        <div className="exp-list">
          {site.skills.map((s) => (
            <Reveal className="exp-item" key={s.title}>
              <div className="exp-meta">
                <span className="when">{s.tools}</span>
                <span className="org">{s.area}</span>
              </div>
              <div className="exp-body">
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
                <ul>
                  {s.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
