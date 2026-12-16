"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { usePreferences } from "@/components/providers/PreferencesProvider";

export function PageTransition({ children }) {
  const pathname = usePathname();
  const { reducedMotion } = usePreferences();
  const containerRef = useRef(null);
  const firstRenderRef = useRef(true);

  useEffect(() => {
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return;
    }
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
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
