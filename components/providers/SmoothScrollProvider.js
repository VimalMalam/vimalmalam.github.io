"use client";

import { createContext, useContext, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePreferences } from "@/components/providers/PreferencesProvider";

gsap.registerPlugin(ScrollTrigger);

const SmoothScrollContext = createContext({
  scrollToTarget: () => {},
});

export function SmoothScrollProvider({ children }) {
  const { reducedMotion } = usePreferences();
  const pathname = usePathname();
  const lenisRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      if (typeof window !== "undefined" && window.__lenis) {
        delete window.__lenis;
      }
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;
    window.__lenis = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      gsap.ticker.remove(tick);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenisRef.current = null;
      if (window.__lenis === lenis) delete window.__lenis;
    };
  }, [reducedMotion, pathname]);

  const scrollToTarget = (selectorOrId) => {
    const id = selectorOrId.replace(/^\/?#/, "");
    const el = document.getElementById(id);
    if (!el) return;

    if (!reducedMotion && lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -80, duration: 1.05 });
    } else {
      el.scrollIntoView({ behavior: "auto" });
    }
  };

  const scrollToY = (y) => {
    if (!reducedMotion && lenisRef.current) {
      lenisRef.current.scrollTo(y, { duration: 0.9 });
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
