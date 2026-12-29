import { site } from "@/data/site";
import RoomLoop from "./RoomLoop";
import Timeline from "./Timeline";

/** Shot 3, from the floor on the left: the words scroll past on the right. */
export default function About() {
  return (
    <section id="about" data-shot className="scene right about" aria-labelledby="about-title">
      <div className="col">
        <p className="about-label" id="about-title" data-letters>About</p>
        <h2 className="about-head" data-letters>Believable first. Beautiful because of it.</h2>
        <p className="lead" data-rise>I make 3D for things people can&rsquo;t see yet: a building before it is built, a product before the shoot, a training space before the headset goes on.</p>
        <p className="lead" data-rise>Realism comes from getting the basics right. Scale, edge wear, surface roughness and light have to agree with each other, or the eye notices. Production adds a second test: the asset has to be <strong className="hl">clean, light enough for its platform</strong> and easy for the next person to open. I build for both from the first block-out, and use <strong className="hl">AI-assisted workflows</strong> to speed up production.</p>
        <figure className="about-frame" data-rise>
          <RoomLoop />
        </figure>
        <h3 className="eyebrow">Education</h3>
        <Timeline entries={site.education} />
      </div>
    </section>
  );
}
