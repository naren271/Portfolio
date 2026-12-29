import Rich from "./Rich";
import { site } from "@/data/site";

const two = (n: number) => String(n).padStart(2, "0");

/** Shot 7, his right profile: six cards, what the client gets and why it matters to them. */
export default function Services() {
  return (
    <section id="services" data-shot className="scene right services" aria-labelledby="services-title">
      <div className="col wide">
        <p className="eyebrow" data-rise>The value I bring</p>
        <h2 id="services-title" data-letters>Services</h2>
        <ul className="service-cards">
          {site.services.map((service, i) => (
            <li key={service.title} data-rise data-glass>
              <span className="service-num" aria-hidden="true">{two(i + 1)}</span>
              <h3>{service.title}</h3>
              <p><Rich text={service.summary} /></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
