"use client";

import { useState } from "react";
import { profileContent } from "@/content/profile";

export function HowIWorkSection() {
  const { howIWork } = profileContent;
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="how-i-work"
      className="relative z-10 border-b border-[var(--border)] bg-[var(--bg)] py-16 sm:py-24"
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
            {String(activeStep + 1).padStart(2, "0")} / 03
          </span>
        </div>

        <ol className="grid gap-6 md:grid-cols-3">
          {howIWork.map((item, idx) => {
            const isCurrent = activeStep === idx;
            const isPast = idx < activeStep;
            return (
              <li
                key={item.step}
                onPointerEnter={() => setActiveStep(idx)}
                className={`surface-card rounded-2xl p-6 transition-colors duration-300 ${
                  isCurrent
                    ? "border-[var(--teal)] shadow-lg"
                    : isPast
                      ? "border-[var(--border-strong)]"
                      : "border-[var(--border)]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className="w-full text-left"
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
                      className={`h-full origin-left bg-[var(--teal)] transition-transform duration-300 ${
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
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
