import { site } from "@/data/site";

const two = (n: number) => String(n).padStart(2, "0");

/** Six cards: what the client gets. */
export default function Services() {
  return (
    <section id="services" className="sec services" aria-labelledby="services-title">
      <div className="sec-inner">
        <div className="sec-head">
          <p className="eyebrow">What I bring</p>
          <h2 id="services-title">Services</h2>
        </div>
        <ul className="service-cards">
          {site.services.map((service, i) => (
            <li key={service.title}>
              <span className="service-num" aria-hidden="true">{two(i + 1)}</span>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
