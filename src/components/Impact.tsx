import Rich from "./Rich";
import { site } from "@/data/site";

function Flow({ label, steps, kind }: { label: string; steps: string[]; kind: "before" | "after" }) {
  return (
    <div className={`flow flow-${kind}`} data-rise>
      <p>{label}</p>
      <ol>
        {steps.map((step) => (
          <li key={step} data-glass>{step}</li>
        ))}
      </ol>
    </div>
  );
}

/** Shot 4, his left profile: he looks at the story. The loop before and after, then problem, change and result. */
export default function Impact() {
  const { title, lead, before, after, points } = site.impact;
  return (
    <section id="impact" data-shot className="scene impact" aria-labelledby="impact-title">
      <div className="col wide">
        <p className="eyebrow" data-rise>Impact at Next XR India</p>
        <h2 id="impact-title" data-letters>{title}</h2>
        <p className="lead" data-rise>{lead}</p>
        <div className="flows">
          <Flow label="Every fix, before" steps={before} kind="before" />
          <Flow label="Every fix, after" steps={after} kind="after" />
        </div>
        <dl className="impact-points">
          {points.map((point) => (
            <div key={point.title} data-rise data-glass>
              <dt>{point.title}</dt>
              <dd><Rich text={point.text} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
