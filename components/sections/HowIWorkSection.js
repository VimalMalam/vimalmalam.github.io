"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profileContent } from "@/content/profile";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import {
  scheduleIdleSetup,
  scheduleScrollTriggerRefresh,
} from "@/lib/scheduleScroll";

gsap.registerPlugin(ScrollTrigger);

export function HowIWorkSection() {
  const { howIWork } = profileContent;
  const { reducedMotion } = usePreferences();
  const sectionRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    let ctx = null;
    const cancelSetup = scheduleIdleSetup(() => {
      ctx = gsap.context(() => {
        const isPhone = window.innerWidth < 768;
        ScrollTrigger.create({
          trigger: el,
          start: "top 72px",
          end: isPhone ? "+=95%" : "+=155%",
          pin: true,
          scrub: 0.4,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 5,
          onUpdate: (self) => {
            const idx = Math.min(
              howIWork.length - 1,
              Math.floor(self.progress * howIWork.length * 0.999)
            );
            setActiveStep(idx);
          },
        });
      }, el);

      scheduleScrollTriggerRefresh(60);
    }, 90);

    return () => {
      cancelSetup();
      ctx?.revert();
    };
  }, [reducedMotion, howIWork.length]);

  return (
    <section
      id="how-i-work"
      ref={sectionRef}
      className="relative z-10 border-b border-[var(--border)] bg-[var(--bg)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--teal)]">
              04 // Process
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text)] sm:text-4xl">
              How I work
            </h2>
            <p className="mt-2 text-base text-[var(--text-muted)]">
              A calm three-step engineering sequence from requirements to
              verified production builds.
            </p>
          </div>

          <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-xs text-[var(--amber)]">
            {reducedMotion
              ? "03 Steps"
              : `${String(activeStep + 1).padStart(2, "0")} / 03`}
          </span>
        </div>

        <ol className="grid gap-6 md:grid-cols-3">
          {howIWork.map((item, idx) => {
            const isCurrent = reducedMotion || activeStep === idx;
            const isPast = !reducedMotion && idx < activeStep;
            return (
              <li
                key={item.step}
                className={`surface-card rounded-2xl p-6 transition-colors duration-300 ${
                  isCurrent
                    ? "border-[var(--teal)] shadow-lg"
                    : isPast
                      ? "border-[var(--border-strong)]"
                      : "border-[var(--border)]"
                }`}
              >
                <div className="flex items-center justify-between pb-3">
                  <span className="font-mono text-sm font-semibold text-[var(--amber)]">
                    {item.step}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {item.layer}
                  </span>
                </div>

                {/* Progress hairline */}
                <div className="h-0.5 w-full overflow-hidden rounded-full bg-[var(--border)]">
                  <div
                    className={`h-full bg-[var(--teal)] transition-transform duration-300 origin-left ${
                      isCurrent || isPast ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  {item.summary}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
