import { ArrowIcon, DownloadIcon } from "./Icons";
import { site } from "@/data/site";
import { hasCv } from "@/lib/cv";
import Rich from "./Rich";
import HeroTiles from "./HeroTiles";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH;

// Software tiles floating around the set, at three depths. x, y: centre in picture fractions; s: size.
const floats = [
  { name: "Unreal Engine", file: "unreal.svg", x: 0.3, y: 0.5, s: 0.13, depth: "mid", look: "on-light" },
  { name: "Substance 3D Painter", file: "painter.svg", x: 0.685, y: 0.36, s: 0.11, depth: "far", look: "full" },
  { name: "Blender", file: "blender-256.png", x: 0.655, y: 0.8, s: 0.13, depth: "near" },
];

const links = ["Experience", "About", "Impact", "Brands", "Portfolio", "Services", "Tools", "Contact"]; // the same sections as the menu

/** First screen: shot 1 of the film (see Film.tsx), square on Naren with his name behind him. Only the words and the software tiles live here. */
export default function Hero() {
  return (
    <section id="hero" data-shot aria-labelledby="hero-title">
      <nav className="hero-nav" aria-label="Sections">
        <ul data-glass>
          {links.map((label) => (
            <li key={label}><a href={`#${label.toLowerCase()}`}>{label}</a></li>
          ))}
        </ul>
      </nav>
      <div className="hero-copy">
        <p className="hero-city">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21Z" /><circle cx="12" cy="9.500" r="2.500" /></svg>
          {site.city}
        </p>
        <h1 id="hero-title">
          <span className="sr-only">{site.heroName}, </span>
          {["AI Integrated", "3D Artist"].map((w) => <span key={w} className="hero-word">{w} </span>)}
          <small>{site.focus}</small>
        </h1>
        <p className="hero-tagline"><Rich text={site.tagline} /></p>
        <div className="hero-actions">
          <a href="#portfolio" className="btn btn-main">View my work <ArrowIcon /></a>
          {hasCv && <a href={site.cv} download className="btn btn-ghost">Download CV <DownloadIcon /></a>}
        </div>
      </div>
      <div id="robot-stage" className="robot-stage" aria-hidden="true">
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
