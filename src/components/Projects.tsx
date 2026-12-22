import WorkGrid from "@/components/WorkGrid";

/** The Portfolio: one collection with its category filters on top. AURELIA, The Forgotten District and Voidborn
 *  lead as large scenes; the rest follow as a plain grid. Covers show at once: no reveal hides them while the visitor scrolls. */
export default function Projects() {
  return (
    <section id="portfolio" className="sec portfolio" aria-labelledby="portfolio-title">
      <div className="sec-inner">
        <div className="sec-head">
          <h2 id="portfolio-title">Portfolio</h2>
        </div>
        <WorkGrid lead />
      </div>
    </section>
  );
}
