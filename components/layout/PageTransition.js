"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { usePreferences } from "@/components/providers/PreferencesProvider";

export function PageTransition({ children }) {
  const pathname = usePathname();
  const { reducedMotion } = usePreferences();
  const containerRef = useRef(null);
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (reducedMotion) {
      gsap.set(el, { clearProps: "opacity,transform" });
      prevPathnameRef.current = pathname;
      return;
    }

    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0.72, y: 10 },
        { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [pathname, reducedMotion]);

  return (
    <div ref={containerRef} className="flex-1">
      {children}
    </div>
  );
}
