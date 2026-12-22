import { site } from "@/data/site";
import RoomLoop from "./RoomLoop";

type Entry = { role: string; place: string; when: string; note?: string };

function Timeline({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <div className="timeline">
      <h3>{title}</h3>
      <ol>
        {entries.map((e) => (
          <li key={e.role}>
            <p className="tl-role">{e.role}</p>
            {(e.place || e.when) && (
              <p className="tl-place">
                {e.place}
                {e.when && <span className="tl-when">{e.when}</span>}
              </p>
            )}
            {e.note && <p className="tl-note">{e.note.split(/(30\+|45\+)/).map((part, i) => (i % 2 ? <strong key={part}>{part}</strong> : part))}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The scene comes to life: the label, the line, the living room opening up; then compact experience and education.
 *  Scroll motion is added by ScrollStory; without it everything simply stands here. */
export default function About() {
  return (
    <section id="about" className="sec about" aria-labelledby="about-title">
      <div className="sec-inner">
        <p className="about-label" id="about-title">About</p>
      </div>
      <div className="sec-inner about-grid">
        <div className="about-text">
          <h2 className="about-head">Every detail tells a story.</h2>
          <p className="about-copy">
            I model, texture, light and animate architecture, products and environments. I shape each shot from the first
            block-out to the final frame, refining light, scale and materials until they hold up close.
          </p>
          <p className="about-stat">
            <b>6</b> years of hands-on 3D experience
          </p>
        </div>
        <figure className="about-frame">
          <RoomLoop />
        </figure>
      </div>
      <div className="sec-inner about-history">
        <i className="about-line" aria-hidden="true" />
        <Timeline title="Experience" entries={site.experience} />
        <Timeline title="Education" entries={site.education} />
      </div>
    </section>
  );
}
