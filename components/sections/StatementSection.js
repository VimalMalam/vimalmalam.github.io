"use client";

import { useEffect, useRef, useState } from "react";
import { profileContent } from "@/content/profile";
import { usePreferences } from "@/components/providers/PreferencesProvider";

export function StatementSection() {
  const { statement } = profileContent;
  const { reducedMotion } = usePreferences();
  const sectionRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion || revealed) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [reducedMotion, revealed]);

  const show = reducedMotion || revealed;

  return (
    <section
      id="statement"
      ref={sectionRef}
      className="border-b border-[var(--border)] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--teal)]">
          {statement.eyebrow}
        </p>

        <h2 className="mt-6 space-y-2 font-display text-3xl font-extrabold leading-[1.06] tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl">
          {statement.lines.map((line, lineIdx) => (
            <span
              key={line}
              style={{
                transitionDelay: show && !reducedMotion ? `${lineIdx * 110}ms` : "0ms",
              }}
              className={`block transition-[opacity,transform] duration-500 ease-out ${
                show ? "translate-y-0 opacity-100" : "translate-y-3 opacity-80"
              }`}
            >
              {line}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
