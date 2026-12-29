import Image from "next/image";
import Link from "next/link";
import Badge from "./Badge";
import Clock from "./Clock";
import ContactForm from "./ContactForm";
import { ArrowIcon, socialIcons } from "./Icons";
import { site } from "@/data/site";
import { hasCv } from "@/lib/cv";
import { listed } from "@/data/work";

const latest = [...listed].sort((a, b) => b.published.localeCompare(a.published)).slice(0, 5);

/** Shot 9: he turns to the front, then becomes the photo on his badge. Three columns of cards around it. */
export default function Contact() {
  return (
    <section data-shot className="contact" aria-labelledby="contact-title">
      <div id="contact" className="cards" data-shot>
        <div className="cards-side">
          <div className="card hello" data-glass>
            <h2 id="contact-title" data-letters>Hello! I&rsquo;m Naren</h2>
            <div>
              <p className="sub">Need it to look real? Tell me what it has to do.</p>
              <p>Send the brief, a sketch or just the problem, and where it will be used: headset, game engine, screen or print.</p>
              <ContactForm />
            </div>
          </div>
          <div className="card where" data-glass>
            <p className="sub">{site.location}</p>
            <Clock />
            <i aria-hidden="true" />
          </div>
          <div className="card act" data-glass>
            <a className="btn btn-main" href={`mailto:${site.email}`}>Email me</a>
            {hasCv
              ? <a className="btn btn-ghost" href={site.cv} download>Download CV</a>
              : <a className="btn btn-ghost" href={site.artstation} target="_blank" rel="noopener noreferrer">ArtStation</a>}
            <p>{site.email}</p>
          </div>
        </div>
        <div className="card pass" data-glass>
          <Badge />
          <p className="sub">Digital pass</p>
          <p>Drag it, or tap to turn it over</p>
        </div>
        <div className="cards-side">
          <ul className="card socials" data-glass>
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
          <div className="card latest" data-glass>
            <h3 className="sub">Latest projects</h3>
            <ul>
              {latest.map((work) => (
                <li key={work.slug}>
                  <Link prefetch={false} href={`/work/${work.slug}`}>
                    <span><Image src={work.cover} alt="" fill sizes="120px" style={{ objectPosition: work.coverPosition }} /></span>
                    <b>{work.title}<small>{work.category}</small></b>
                    <ArrowIcon />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
