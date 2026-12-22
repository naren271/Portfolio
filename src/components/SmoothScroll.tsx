"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, motionOK } from "@/lib/motion";

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

/** Puts the home page back where the visitor left it. Repeats while late images still change the page height,
 *  until the visitor does something: from then on the scrolling, or the next page, is theirs. */
function restoreHome(lenis?: Lenis | null) {
  const y = Number(sessionStorage.getItem("home-y") ?? 0);
  const timers = [0, 250, 700, 1400].map((wait) =>
    setTimeout(() => {
      if (Math.abs(window.scrollY - y) < 4) return;
      window.scrollTo(0, y);
      lenis?.scrollTo(y, { immediate: true, force: true });
    }, wait),
  );
  const stop = () => timers.forEach(clearTimeout);
  for (const input of ["pointerdown", "wheel", "touchstart", "keydown"]) window.addEventListener(input, stop, { once: true, passive: true });
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();
  const shown = useRef(pathname); // the page on screen, as the router last rendered it
  const popped = useRef(false);
  useEffect(() => void (shown.current = pathname), [pathname]);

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
      if (window.location.hash !== href) window.history.pushState(window.history.state, "", href); // keeps Next's router state, so Back works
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

  // A fresh load or reload starts at the top (or at its #section): the browser must not bring back an old position.
  // Moving between pages inside the site keeps the browser's own restoring, so Back returns to the same place.
  useEffect(() => {
    const manual = () => (history.scrollRestoration = "manual");
    // Back from a project that needed a reload (see onPop) returns to the saved place on the home page
    if (sessionStorage.getItem("home-back")) {
      sessionStorage.removeItem("home-back");
      restoreHome();
    } else if (!window.location.hash) window.scrollTo(0, 0);
    history.scrollRestoration = "auto";
    window.addEventListener("pagehide", manual);
    // A page first loaded at an #anchor has no router state in its history entry, so Next ignores Back to it.
    // When Back lands on such an entry for another page than the one shown, load that page.
    const onPop = (e: PopStateEvent) => {
      popped.current = true; // Back or Forward: keep the place the browser restores
      const clean = (path: string) => path.replace(/\/$/, "") || "/";
      const here = clean(window.location.pathname.slice((process.env.NEXT_PUBLIC_BASE_PATH ?? "").length));
      if (!e.state && here !== clean(shown.current)) {
        if (here === "/") sessionStorage.setItem("home-back", "1");
        window.location.reload();
      }
    };
    window.addEventListener("popstate", onPop);
    // Remembers the place on the home page, for Back from a project
    const onScroll = () => {
      if (window.location.pathname.replace(/\/$/, "") === (process.env.NEXT_PUBLIC_BASE_PATH ?? "")) sessionStorage.setItem("home-y", String(Math.round(window.scrollY)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pagehide", manual);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  // A project page opens at its top. Back to the home page keeps the place the browser restores.
  useEffect(() => {
    lenis?.start();
    const id = setTimeout(() => {
      const back = popped.current;
      popped.current = false;
      const el = document.getElementById(window.location.hash.slice(1));
      if (back && pathname === "/") restoreHome(lenis);
      else if (back) lenis?.scrollTo(window.scrollY, { immediate: true, force: true }); // keeps Lenis in step with the restored place
      else if (el) el.scrollIntoView();
      else if (pathname !== "/") lenis?.scrollTo(0, { immediate: true, force: true });
      lenis?.resize();
      ScrollTrigger.refresh();
    }, 60);
    return () => clearTimeout(id);
  }, [pathname, lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
