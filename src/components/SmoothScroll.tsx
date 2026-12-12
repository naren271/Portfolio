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
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      if (href.length < 2) return;
      const el = document.querySelector<HTMLElement>(href);
      if (!el) return;
      e.preventDefault();
      const wasOpen = document.documentElement.classList.contains("menu-open");
      window.dispatchEvent(new Event("menu:close"));
      setTimeout(() => {
        if (lenis) lenis.scrollTo(el, { duration: 1.6 });
        else el.scrollIntoView({ behavior: motionOK() ? "smooth" : "auto" });
      }, wasOpen ? 450 : 0);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lenis]);

  // After moving to another page: start at the top, or at the #section the link pointed to
  useEffect(() => {
    lenis?.start();
    const id = setTimeout(() => {
      const el = window.location.hash ? document.querySelector<HTMLElement>(window.location.hash) : null;
      if (lenis) lenis.scrollTo(el ?? 0, { immediate: true, force: true });
      else if (el) el.scrollIntoView();
      ScrollTrigger.refresh();
    }, 60);
    return () => clearTimeout(id);
  }, [pathname, lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
