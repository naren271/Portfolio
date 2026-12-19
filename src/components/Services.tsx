import { site } from "@/data/site";

export default function Services() {
  return (
    <section id="services" className="sec services" aria-labelledby="services-title">
      <div className="sec-inner">
        <h2 id="services-title">Services</h2>
        <ul className="service-list">
          {site.services.map((service) => (
            <li key={service.title}>
              <p className="service-tools">{service.tools}</p>
              <div>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
