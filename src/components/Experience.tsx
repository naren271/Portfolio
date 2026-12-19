import Reveal from "./Reveal";
import { site } from "@/data/site";

/** "What I Do" — Naren's disciplines and tools. */
export default function Experience() {
  return (
    <section id="expertise" className="sec">
      <div className="sec-inner">
        <Reveal>
          <h2>What I do</h2>
          <p className="sec-lead">{site.education}</p>
        </Reveal>
        <div className="exp-list">
          {site.skills.map((s) => (
            <Reveal className="exp-item" key={s.title}>
              <div className="exp-meta">
                {s.tools}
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
