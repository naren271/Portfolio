"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap, motionOK } from "@/lib/motion";
import { useLenis } from "./SmoothScroll";
import Magnetic from "./Magnetic";
import { site } from "@/data/site";

// "#x" links stay plain <a> (SmoothScroll handles them); links to other pages use Next's <Link>
function NavLink(props: React.ComponentProps<"a"> & { href: string }) {
  return props.href.startsWith("#") ? <a {...props} /> : <Link {...props} />;
}

// "/#x" links become plain "#x" on the home page so they scroll smoothly instead of reloading
const items = [
  { label: "Home", href: "/#top" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Impact", href: "/#impact" },
  { label: "Brands", href: "/#brands" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Services", href: "/#services" },
  { label: "Tools", href: "/#tools" },
  { label: "Contact", href: "/#contact" },
];

/** Full-screen menu: colour layers slide in one after another, then the links rise up. */
export default function StaggeredMenu() {
  const [open, setOpen] = useState(false);
  const isHome = usePathname() === "/";
  const lenis = useLenis();
  const layersRef = useRef<HTMLDivElement[]>([]);
  const panelRef = useRef<HTMLElement>(null);
  const labelsRef = useRef<HTMLSpanElement[]>([]);
  const socialsRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  // The button steps aside while the hero's own row of links is in view
  const path = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    const row = document.querySelector(".hero-nav ul");
    root.classList.toggle("nav-out", !row);
    if (!row) return;
    const io = new IntersectionObserver(([e]) => root.classList.toggle("nav-out", !e.isIntersecting));
    io.observe(row);
    return () => io.disconnect();
  }, [path]);

  useEffect(() => {
    gsap.set([...layersRef.current, panelRef.current], { xPercent: -100, visibility: "hidden" });
  }, []);

  const animate = useCallback((toOpen: boolean) => {
    const layers = layersRef.current;
    const panel = panelRef.current!;
    tlRef.current?.kill();
    if (!motionOK()) {
      gsap.set([...layers, panel], { xPercent: toOpen ? 0 : -100, visibility: toOpen ? "visible" : "hidden" });
      gsap.set(labelsRef.current, { yPercent: 0, rotate: 0 });
      gsap.set(socialsRef.current, { y: 0, opacity: 1 });
      return;
    }
    const tl = gsap.timeline();
    if (toOpen) {
      tl.set([...layers, panel], { visibility: "visible" })
        .to(layers, { xPercent: 0, duration: 0.5, ease: "power4.out", stagger: 0.07 })
        .to(panel, { xPercent: 0, duration: 0.65, ease: "power4.out" }, "-=0.3")
        .fromTo(
          labelsRef.current,
          { yPercent: 140, rotate: 10 },
          { yPercent: 0, rotate: 0, duration: 1, ease: "power4.out", stagger: 0.1 },
          "-=0.4",
        )
        .fromTo(socialsRef.current, { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, "<");
    } else {
      tl.to([panel, ...[...layers].reverse()], {
        xPercent: -100,
        duration: 0.32,
        ease: "power3.in",
        stagger: 0.04,
      }).set([...layers, panel], { visibility: "hidden" });
    }
    if (!motionOK()) tl.timeScale(20);
    tlRef.current = tl;
  }, []);

  const setMenu = useCallback(
    (next: boolean) => {
      setOpen(next);
      document.documentElement.classList.toggle("menu-open", next);
      animate(next);
      if (lenis) {
        if (next) lenis.stop();
        else lenis.start();
      }
    },
    [animate, lenis],
  );

  useEffect(() => {
    const close = () => {
      if (document.documentElement.classList.contains("menu-open")) setMenu(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !document.documentElement.classList.contains("menu-open")) return;
      close();
      document.querySelector<HTMLButtonElement>(".sm-toggle")?.focus();
    };
    window.addEventListener("menu:close", close);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("menu:close", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [setMenu]);

  useEffect(() => {
    if (!open) return;
    const contents = document.querySelectorAll<HTMLElement>("main, footer");
    contents.forEach((element) => { element.inert = true; });
    return () => contents.forEach((element) => { element.inert = false; });
  }, [open]);

  return (
    <>
      <header className="sm-header">
        <Magnetic>
          <button
            className="sm-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="sm-panel"
            onClick={() => setMenu(!open)}
          >
            <span className="sm-toggle-textWrap" aria-hidden="true">
              <span className="sm-toggle-textInner">
                <span>Menu</span>
                <span>Close</span>
              </span>
            </span>
            <span className="sm-icon" aria-hidden="true" />
          </button>
        </Magnetic>
      </header>

      <div className="sm-layer l1" aria-hidden="true" ref={(el) => { if (el) layersRef.current[0] = el; }} />
      <div className="sm-layer l2" aria-hidden="true" ref={(el) => { if (el) layersRef.current[1] = el; }} />
      <aside id="sm-panel" className="sm-panel" ref={panelRef} data-lenis-prevent aria-hidden={!open} inert={!open}>
        <ul className="sm-list">
          {items.map((it, i) => {
            const href = isHome && it.href.startsWith("/#") ? it.href.slice(1) : it.href;
            return (
            <li className="sm-item-wrap" key={it.href}>
              <NavLink className="sm-item" href={href} onClick={() => !href.startsWith("#") && setMenu(false)}>
                <span className="sm-item-label" ref={(el) => { if (el) labelsRef.current[i] = el; }}>
                  {it.label}
                </span>
              </NavLink>
            </li>
            );
          })}
        </ul>
        <div className="sm-socials" ref={socialsRef}>
          <h3>Socials</h3>
          <ul>
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
}
