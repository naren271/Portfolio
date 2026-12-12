import { site } from "@/data/site";

// The year is worked out when the site is built
export default function Footer() {
  return (
    <footer>
      <div className="sec-inner">
        <span>
          © {new Date().getFullYear()} {site.fullName}. Crafted with passion.
        </span>
        <a href="#top" className="to-top">
          Back to top <i>↑</i>
        </a>
      </div>
    </footer>
  );
}
