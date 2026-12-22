import { ArrowIcon } from "./Icons";
import { site } from "@/data/site";
import HeroTiles from "./HeroTiles";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH;

// Software tiles floating around the set, at three depths. x, y: centre in picture fractions; s: size.
const floats = [
  { name: "Unreal Engine", file: "unreal.svg", x: 0.45, y: 0.17, s: 0.16, depth: "mid", look: "on-light" },
  { name: "Substance 3D Painter", file: "painter.svg", x: 0.86, y: 0.17, s: 0.14, depth: "far", look: "full" },
  { name: "Blender", file: "blender-256.png", x: 0.325, y: 0.71, s: 0.16, depth: "near" },
];

/** First screen: Naren's avatar on the neon set (one still picture), software tiles floating at different depths,
 *  and the Last Delivery robot at #package, which the CSS maps onto the picture's floor. */
export default function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">
          <span className="sr-only">{site.heroName}, </span>
          {site.title.split(" ").map((word, i) => (
            <span key={word} className={`hero-title ht-${i}`} data-text={word}>{word} </span>
          ))}
        </h1>
        <p className="hero-tagline">{site.tagline}</p>
        <a href="#portfolio" className="btn btn-red">View my work <ArrowIcon /></a>
      </div>
      <div id="robot-stage" className="robot-stage" aria-hidden="true">
        <img className="hero-art" src={`${BASE}/hero/hero.webp`} alt="" fetchPriority="high" />
        <i className="hero-shade" />
        {floats.map((f, i) => (
          <span key={f.name} className={`float float-${f.depth}`} style={{ "--x": f.x, "--y": f.y, "--s": f.s, "--i": i } as React.CSSProperties}>
            <img src={`${BASE}/marks/${f.file}`} alt="" className={f.look} />
          </span>
        ))}
        <HeroTiles />
        <canvas id="package" />
      </div>
    </section>
  );
}
