import { site } from "@/data/site";

// The year is worked out when the site is built
export default function Footer() {
  return (
    <footer>
      <div className="sec-inner">
        <span>
          © {new Date().getFullYear()} {site.fullName} · {site.title}
        </span>
        <nav aria-label="Elsewhere">
          <a href={`mailto:${site.email}`}>Email</a>
          {site.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
          ))}
        </nav>
        <a href="#top" className="to-top">
          Back to top <i>↑</i>
        </a>
      </div>
    </footer>
  );
}
