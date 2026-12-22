import { ArrowIcon, socialIcons } from "./Icons";
import { site } from "@/data/site";

// The résumé download stays hidden until the designer PDF is ready.
export default function Contact() {
  return (
    <section id="contact" className="sec contact" aria-labelledby="contact-title">
      <div className="sec-inner contact-card">
        <p className="eyebrow">Contact</p>
        <h2 id="contact-title">
          Have a project in mind? <span>Let&rsquo;s bring it to life in 3D.</span>
        </h2>
        <a className="btn btn-red contact-main" href={`mailto:${site.email}`}>
          Email me <ArrowIcon />
        </a>
        <p className="contact-email">{site.email}</p>
        <ul className="contact-links">
          {site.socials.map((social) => {
            const Icon = socialIcons[social.label];
            return (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noopener noreferrer">
                  {Icon && <Icon />} {social.label}
                </a>
              </li>
            );
          })}
        </ul>
        <p className="contact-where">{site.location}</p>
      </div>
    </section>
  );
}
