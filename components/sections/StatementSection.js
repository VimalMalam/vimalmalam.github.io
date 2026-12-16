"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profileContent } from "@/content/profile";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { scheduleIdleSetup } from "@/lib/scheduleScroll";

gsap.registerPlugin(ScrollTrigger);

export function StatementSection() {
  const { statement } = profileContent;
  const { reducedMotion } = usePreferences();
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    let ctx = null;
    const cancelSetup = scheduleIdleSetup(() => {
      ctx = gsap.context(() => {
        const words = el.querySelectorAll(".statement-word");
        if (!words.length) return;

        gsap.fromTo(
          words,
          { opacity: 0.16, y: 12 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.06,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              end: "top 34%",
              scrub: 0.45,
            },
          }
        );
      }, el);
    }, 30);

    return () => {
      cancelSetup();
      ctx?.revert();
    };
  }, [reducedMotion]);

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
            <span key={line} className="block">
              {line.split(" ").map((word, wordIdx) => (
                <span
                  key={`${lineIdx}-${wordIdx}`}
                  className="statement-word mr-[0.26em] inline-block"
                >
                  {word}
                </span>
              ))}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
