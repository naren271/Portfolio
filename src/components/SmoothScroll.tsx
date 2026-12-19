"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, motionOK } from "@/lib/motion";

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();

  // Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync
  useEffect(() => {
    if (!motionOK()) return;
    const l = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    l.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Lenis must be created on the client
    setLenis(l);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
    };
  }, []);

  // In-page links (#projects etc.) scroll smoothly and close the menu first
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#"]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = a.getAttribute("href") ?? "";
      if (href.length < 2) return;
      const el = document.getElementById(href.slice(1));
      if (!el) return;
      e.preventDefault();
      if (window.location.hash !== href) window.history.pushState(null, "", href);
      const wasOpen = document.documentElement.classList.contains("menu-open");
      window.dispatchEvent(new Event("menu:close"));
      setTimeout(() => {
        el.setAttribute("tabindex", "-1");
        el.focus({ preventScroll: true });
        if (lenis) lenis.scrollTo(el, { duration: 1.2 });
        else el.scrollIntoView({ behavior: motionOK() ? "smooth" : "auto" });
      }, wasOpen && motionOK() ? 360 : 0);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lenis]);

  // Next restores the native scroll position when navigating back from a project.
  useEffect(() => {
    lenis?.start();
    const id = setTimeout(() => {
      const el = document.getElementById(window.location.hash.slice(1));
      if (el) el.scrollIntoView();
      lenis?.resize();
      ScrollTrigger.refresh();
    }, 60);
    return () => clearTimeout(id);
  }, [pathname, lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
