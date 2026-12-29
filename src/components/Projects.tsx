import WorkGrid from "@/components/WorkGrid";

/** Shot 6: the camera pulls back and he stands aside, so the work leads.
 *  The Portfolio: one collection with its category filters on top. AURELIA, The Forgotten District and Voidborn
 *  lead as large scenes; the rest follow as a plain grid. Covers show at once: no reveal hides them while the visitor scrolls. */
export default function Projects() {
  return (
    <section id="portfolio" data-shot className="portfolio" aria-labelledby="portfolio-title">
      <div className="scene portfolio-head">
        <div className="col">
          <h2 id="portfolio-title" data-letters>Portfolio</h2>
          <p className="lead" data-rise>Every project here started with a problem to solve. The render came after.</p>
        </div>
      </div>
      <WorkGrid lead />
    </section>
  );
}
