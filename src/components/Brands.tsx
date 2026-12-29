import Image from "next/image";
import { site } from "@/data/site";

const rows = [0, 4, 8].map((i) => site.brands.slice(i, i + 4));

/** Shot 5, the extreme close-up: the logos cross in front of him in three bands. Each band holds its logos four times, so it never ends;
 *  the repeats are hidden from screen readers. Reduced motion: the bands stand still and wrap (see the CSS). */
export default function Brands() {
  return (
    <section id="brands" data-shot className="scene hold brands" aria-labelledby="brands-title">
      <div className="pin">
        <h2 id="brands-title" data-letters>Brands I&rsquo;ve worked on</h2>
        <p className="lead" data-rise>Automotive, engineering, education, culture and government. Each asks for something different: technical accuracy, clear teaching or a sense of place.</p>
        <div className="bands">
          {rows.map((row, i) => (
            <div className="band" key={i}>
              {[0, 1, 2, 3].map((copy) => (
                <ul key={copy} aria-hidden={copy > 0 || undefined}>
                  {row.map((brand) => (
                    <li key={brand.name}>
                      <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH}/brands/${brand.logo}`} alt={copy ? "" : brand.name} width={brand.w} height={brand.h} loading="eager" style={{ height: `calc(var(--card) * ${brand.size})`, width: "auto" }} />
                      {brand.logo === "karnataka.webp" && <span aria-hidden="true">Government<br />of Karnataka</span>}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
