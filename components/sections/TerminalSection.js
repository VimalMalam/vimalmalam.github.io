"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const InteractiveTerminal = dynamic(
  () => import("@/components/terminal/InteractiveTerminal"),
  {
    ssr: false,
    loading: () => (
      <div className="surface-card rounded-2xl p-6 font-mono text-xs text-[var(--text-muted)]">
        Loading terminal session...
      </div>
    ),
  }
);

export function TerminalSection() {
  const sectionRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const raf = window.requestAnimationFrame(() => setShouldLoad(true));
      return () => window.cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="terminal"
      ref={sectionRef}
      className="border-b border-[var(--border)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--teal)]">
              08 // Command Interface
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text)] sm:text-4xl">
              Portfolio, by command
            </h2>
          </div>
          <p className="font-mono text-xs text-[var(--text-muted)]">
            Try: help · about · skills · projects · resume · contact
          </p>
        </div>

        {shouldLoad ? (
          <InteractiveTerminal />
        ) : (
          <div className="surface-card rounded-2xl p-6 font-mono text-sm text-[var(--text-muted)]">
            <p className="text-[var(--amber)]">vimal@portfolio:~$ help</p>
            <p className="mt-2">
              Available commands: help, about, skills, projects, resume, contact
            </p>
            <button
              type="button"
              onClick={() => setShouldLoad(true)}
              className="mt-4 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-xs text-[var(--teal)] hover:border-[var(--border-strong)]"
            >
              Launch interactive terminal
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
