"use client";

import { useEffect, useRef, useState } from "react";
import { profileContent } from "@/content/profile";
import { usePreferences } from "@/components/providers/PreferencesProvider";

export function ExperienceSection() {
  const { experience } = profileContent;
  const { reducedMotion } = usePreferences();
  const containerRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion || visible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [reducedMotion, visible]);

  const drawn = reducedMotion || visible;

  return (
    <section
      id="experience"
      className="border-b border-[var(--border)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--teal)]">
            07 // Experience
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text)] sm:text-4xl">
            Production work &amp; internships
          </h2>
        </div>

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Background track rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-px bg-[var(--border)] sm:left-4"
          />

          {/* Progress rail drawn cleanly with transform scaleY */}
          <div
            aria-hidden="true"
            style={{
              transformOrigin: "top center",
              transform: drawn ? "scaleY(1)" : "scaleY(0.15)",
            }}
            className="absolute bottom-2 left-3 top-2 w-0.5 bg-[var(--teal)] transition-transform duration-700 ease-out sm:left-4"
          />

          <ol className="space-y-8">
            {experience.map((job, idx) => (
              <li key={job.id} className="relative">
                {/* Timeline node marker */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 sm:-left-[37px] ${
                    job.current
                      ? "border-[var(--amber)] bg-[var(--bg)]"
                      : "border-[var(--teal)] bg-[var(--bg)]"
                  }`}
                >
                  {job.current ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--amber)]" />
                  ) : null}
                </span>

                <article className="surface-card rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-3 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-baseline">
                    <div>
                      <span className="font-mono text-xs text-[var(--amber)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-bold text-[var(--text)] sm:text-2xl">
                        {job.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[var(--teal)]">
                        {job.company} · {job.location}
                      </p>
                    </div>
                    <span className="shrink-0 self-start rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-mono text-xs text-[var(--amber)]">
                      {job.period}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                    {job.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--teal)]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {job.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--text-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
