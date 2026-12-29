import Timeline from "./Timeline";
import { site } from "@/data/site";

/** Shot 2, from low on the right: the words take the free left side and hold there for a moment. */
export default function Experience() {
  return (
    <section id="experience" data-shot className="scene hold experience" aria-labelledby="exp-title">
      <div className="pin">
        <div className="col">
          <h2 id="exp-title" data-letters>Experience</h2>
          <p className="exp-years" data-rise><b>6</b> years in 3D, from game art studies and freelance work to XR production</p>
          <Timeline entries={site.experience} />
        </div>
      </div>
    </section>
  );
}
