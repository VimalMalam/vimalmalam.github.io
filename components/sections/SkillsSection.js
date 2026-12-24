"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { skillGroups } from "@/content/skills";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const MARQUEE_ITEMS = [
  "React.js",
  "JavaScript (ES6+)",
  "Tailwind CSS",
  "Vite",
  "Node.js",
  "Express.js",
  "MySQL",
  "Socket.io",
  "JWT",
  "Firebase",
  "Docker",
  "Jest",
  "Gemini API",
  "Git",
  "GitHub",
];

export function SkillsSection() {
  const { reducedMotion } = usePreferences();
  const { scrollToTarget } = useSmoothScroll();

  return (
    <section
      id="skills"
      className="border-b border-[var(--border)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--teal)]">
              06 // Skills
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text)] sm:text-4xl">
              Core capabilities across the stack
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[var(--text-muted)]">
            Grouped cleanly by responsibility across Interface, API, Data, and
            workflow tooling.
          </p>
        </div>

        {/* Oversized hover-reactive capability rows */}
        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {skillGroups.map((group, idx) => (
            <article
              key={group.id}
              id={group.id}
              className="group relative -mx-4 px-4 py-7 transition-colors duration-200 hover:bg-[var(--surface)] sm:-mx-6 sm:px-6 sm:py-9 lg:-mx-8 lg:px-8"
            >
              <div className="grid items-center gap-6 lg:grid-cols-12">
                <div className="flex items-baseline gap-4 lg:col-span-5">
                  <span className="font-mono text-xs font-semibold text-[var(--amber)]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-extrabold tracking-tight text-[var(--text)] transition-colors group-hover:text-[var(--teal)] sm:text-4xl">
                      {group.category}
                    </h3>
                    <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      {group.layerLabel}
                    </p>
                  </div>
                </div>

                <ul className="flex flex-wrap gap-2.5 lg:col-span-6">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm font-medium text-[var(--text)] transition-colors group-hover:border-[var(--border-strong)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="hidden justify-end lg:col-span-1 lg:flex">
                  {group.layerId ? (
                    <Link
                      href="/#stack-explained"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToTarget("stack-explained");
                      }}
                      aria-label={`Inspect ${group.category} in The Stack`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-muted)] transition-colors group-hover:border-[var(--teal)] group-hover:bg-[var(--teal)] group-hover:text-[var(--teal-text)]"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* One calm slow tool marquee */}
        <div
          aria-label="Core engineering tools"
          className="marquee-wrap mt-10 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]/60 py-3"
        >
          <div className="marquee-track items-center gap-6 px-4">
            {(reducedMotion
              ? MARQUEE_ITEMS
              : [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]
            ).map((tool, index) => (
              <span
                key={`${tool}-${index}`}
                aria-hidden={index >= MARQUEE_ITEMS.length ? "true" : undefined}
                className="inline-flex shrink-0 items-center gap-4 font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]"
              >
                <span>{tool}</span>
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[var(--teal)]"
                  aria-hidden="true"
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
