"use client";

import { useEffect, useState } from "react";
import { usePreferences } from "@/components/providers/PreferencesProvider";

export function ScrollProgressBar() {
  const { reducedMotion } = usePreferences();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / total)));
    };

    const raf = window.requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (reducedMotion) return null;

  return (
    <>
      {/* Mobile top hairline scroll progress */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed left-0 right-0 top-16 z-30 h-0.5 bg-transparent md:hidden"
      >
        <div
          style={{ transform: `scaleX(${progress})`, transformOrigin: "left" }}
          className="h-full bg-[var(--amber)]"
        />
      </div>

      {/* Desktop vertical scroll progress ruler */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed right-3 top-1/2 z-30 hidden h-48 w-1.5 -translate-y-1/2 overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface)]/80 md:block"
      >
        <div
          style={{
            height: `${Math.round(progress * 100)}%`,
          }}
          className="w-full rounded-full bg-[var(--amber)] transition-[height] duration-75"
        />
      </div>
    </>
  );
}
