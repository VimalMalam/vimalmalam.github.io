"use client";

import { createContext, useContext, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { usePreferences } from "@/components/providers/PreferencesProvider";

const SmoothScrollContext = createContext({
  scrollToTarget: () => {},
  scrollToY: () => {},
});

const HEADER_OFFSET = 68;

export function SmoothScrollProvider({ children }) {
  const { reducedMotion } = usePreferences();
  const pathname = usePathname();
  const lenisRef = useRef(null);
  const rafRef = useRef(null);

  // Keep a single Lenis instance alive across route changes (only toggle on reducedMotion).
  useEffect(() => {
    if (reducedMotion) {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      if (typeof window !== "undefined" && window.__lenis) {
        delete window.__lenis;
      }
      return;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;
    window.__lenis = lenis;

    const raf = (time) => {
      lenis.raf(time);
      rafRef.current = window.requestAnimationFrame(raf);
    };
    rafRef.current = window.requestAnimationFrame(raf);

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lenis.destroy();
      lenisRef.current = null;
      if (window.__lenis === lenis) delete window.__lenis;
    };
  }, [reducedMotion]);

  // Handle cross-route hash links (e.g. /resume -> /#projects) accurately after paint.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash;
    if (!hash) {
      if (lenisRef.current) {
        lenisRef.current.resize();
      }
      return;
    }

    const id = hash.replace(/^#/, "");
    const rafId = window.requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (!el) return;
      const y = Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
      );
      if (lenisRef.current) {
        lenisRef.current.resize();
        lenisRef.current.scrollTo(y, { immediate: true });
      } else {
        window.scrollTo({ top: y, behavior: "auto" });
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [pathname]);

  const scrollToTarget = (selectorOrId) => {
    const id = selectorOrId.replace(/^\/?#/, "");
    const el = document.getElementById(id);
    if (!el) return;

    const y = Math.max(
      0,
      el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
    );
    if (!reducedMotion && lenisRef.current) {
      lenisRef.current.resize();
      lenisRef.current.scrollTo(y, { duration: 0.85 });
    } else {
      window.scrollTo({ top: y, behavior: "auto" });
    }
  };

  const scrollToY = (y) => {
    if (!reducedMotion && lenisRef.current) {
      lenisRef.current.scrollTo(y, { duration: 0.85 });
    } else {
      window.scrollTo({ top: y, behavior: "auto" });
    }
  };

  return (
    <SmoothScrollContext.Provider value={{ scrollToTarget, scrollToY }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
