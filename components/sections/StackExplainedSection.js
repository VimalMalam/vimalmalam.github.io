"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";

const FLOW_STEPS = [
  {
    id: "interface",
    index: "01",
    layer: "Interface",
    tech: "React",
    shortLabel: "Player submits answer",
    title: "The player submits an answer",
    whatHappens:
      "Inside the React web app, the player selects an option across text, image, audio, or video questions and submits their response for the active quiz or contest.",
    skills: ["React.js (Hooks)", "JavaScript (ES6+)", "REST API integration"],
    whyItMatters:
      "The interface keeps input responsive and clear while treating the client strictly as a display layer — never as the source of truth for scores or contest rules.",
  },
  {
    id: "api",
    index: "02",
    layer: "API",
    tech: "Node.js, Express",
    shortLabel: "Checks & XP calculation",
    title: "Session check, anti-cheat check, and XP calculation",
    whatHappens:
      "The Node.js and Express API verifies the JWT device session, runs server-side anti-cheat checks, and calculates XP using base points plus speed and streak bonuses.",
    skills: ["Node.js", "Express.js", "JWT authentication", "REST API design"],
    whyItMatters:
      "Moving validation, session enforcement, and XP math onto the server keeps live contests fair and stops tampered client requests from affecting rankings.",
  },
  {
    id: "data",
    index: "03",
    layer: "Data",
    tech: "MySQL",
    shortLabel: "Result is saved",
    title: "The result is saved",
    whatHappens:
      "MySQL stores the verified submission, updated session state, and resulting XP progression in relational tables so both the player app and admin panel stay consistent.",
    skills: ["MySQL (schema design)", "Data integrity", "Backend workflows"],
    whyItMatters:
      "A relational database keeps contest records, user progress, and admin reporting aligned even when multiple questions and devices are active.",
  },
  {
    id: "notifications",
    index: "04",
    layer: "Notifications",
    tech: "Firebase",
    shortLabel: "Update is sent",
    title: "A relevant update is sent",
    whatHappens:
      "Once the outcome is saved, multi-channel Firebase notifications deliver relevant updates back to the player for contest activity and session events.",
    skills: ["Firebase", "Event-driven updates", "Session awareness"],
    whyItMatters:
      "Timely updates close the loop without polling, helping players stay informed about contests and account activity across devices.",
  },
];

const STEP_DURATION_MS = 1450;

export function StackExplainedSection() {
  const { reducedMotion } = usePreferences();
  const sectionRef = useRef(null);
  const timerRef = useRef(null);

  const [inView, setInView] = useState(false);
  const [hasAutoPlayed, setHasAutoPlayed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const onVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);

    let observer = null;
    if (sectionRef.current && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry) setInView(entry.isIntersecting);
        },
        { threshold: 0.25 }
      );
      observer.observe(sectionRef.current);
    }

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
    };
  }, []);

  // Auto-play once when section becomes visible (skipped when reducedMotion is active).
  useEffect(() => {
    if (reducedMotion || hasAutoPlayed || !inView || !tabVisible) return;
    const raf = window.requestAnimationFrame(() => {
      setHasAutoPlayed(true);
      setActiveIndex(0);
      setIsPlaying(true);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [inView, hasAutoPlayed, reducedMotion, tabVisible]);

  // Step through stations 0 -> 3 while playing and visible.
  useEffect(() => {
    if (!isPlaying || reducedMotion || !inView || !tabVisible) {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = window.setTimeout(() => {
      setActiveIndex((prev) => {
        if (prev >= FLOW_STEPS.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, STEP_DURATION_MS);

    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isPlaying, activeIndex, reducedMotion, inView, tabVisible]);

  const handleSelectStep = (idx) => {
    setIsPlaying(false);
    setHasAutoPlayed(true);
    setActiveIndex(idx);
  };

  const handleReplay = () => {
    setHasAutoPlayed(true);
    setActiveIndex(0);
    if (!reducedMotion) {
      setIsPlaying(true);
    }
  };

  const activeStep = FLOW_STEPS[activeIndex] || FLOW_STEPS[0];
  // Desktop glowing packet travels across 4 evenly spaced columns (12.5%, 37.5%, 62.5%, 87.5%)
  const packetTranslateX = `${activeIndex * 100}%`;

  return (
    <section
      id="stack-explained"
      ref={sectionRef}
      className="relative z-10 border-b border-[var(--border)] bg-[var(--bg)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--teal)]">
              03 // GK Quiz Request Flow
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text)] sm:text-4xl">
              Follow one quiz answer through the stack
            </h2>
            <p className="mt-2 text-base text-[var(--text-muted)]">
              A high-level look at how a single contest answer moves across my
              GK Quiz platform — click any step to inspect it or replay the flow.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {String(activeIndex + 1).padStart(2, "0")} / 04
            </span>
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--teal)]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[var(--amber)]" aria-hidden="true" />
              <span>Replay</span>
            </button>
          </div>
        </div>

        {/* Desktop: Horizontal 4-station CSS perspective path + visible glowing packet track */}
        <div className="mt-10 hidden md:block">
          {/* Dedicated horizontal signal rail + traveling amber data packet */}
          <div aria-hidden="true" className="relative mb-5 h-7">
            <div className="absolute left-[12.5%] right-[12.5%] top-1/2 h-0.5 -translate-y-1/2 bg-[var(--border-strong)]/45" />
            <div className="absolute inset-x-0 top-1/2 grid -translate-y-1/2 grid-cols-4">
              {FLOW_STEPS.map((step, idx) => (
                <div key={step.id} className="flex justify-center">
                  <span
                    className={`h-2.5 w-2.5 rounded-full border transition-colors duration-200 ${
                      idx <= activeIndex
                        ? "border-[var(--teal)] bg-[var(--teal)]"
                        : "border-[var(--border-strong)] bg-[var(--bg)]"
                    }`}
                  />
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 top-1/2 grid -translate-y-1/2 grid-cols-4">
              <div
                className="quiz-flow-packet-slot flex justify-center"
                style={{
                  transform: `translateX(${packetTranslateX})`,
                  opacity: inView || hasAutoPlayed ? 1 : 0,
                }}
              >
                <span className="quiz-flow-packet" />
              </div>
            </div>
          </div>

          <div className="quiz-flow-perspective relative">
            <div
              role="tablist"
              aria-label="Follow one quiz answer through the four stack layers"
              className="quiz-flow-track relative z-20 grid grid-cols-4 gap-4 lg:gap-5"
            >
              {FLOW_STEPS.map((step, idx) => {
                const isActive = activeIndex === idx;
                const isPassed = idx < activeIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    id={`flow-tab-${step.id}`}
                    aria-selected={isActive}
                    aria-controls={`flow-panel-${step.id}`}
                    onClick={() => handleSelectStep(idx)}
                    className={`quiz-flow-station surface-card group flex flex-col items-start rounded-2xl p-5 text-left ${
                      isActive
                        ? "quiz-flow-station-active border-[var(--amber)] bg-[var(--surface-elevated)]"
                        : isPassed
                          ? "border-[var(--teal)]/60"
                          : "border-[var(--border)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-full border font-mono text-xs font-bold ${
                          isActive
                            ? "border-[var(--amber)] bg-[var(--amber)] text-[var(--amber-text)]"
                            : isPassed
                              ? "border-[var(--teal)] bg-[var(--teal)]/15 text-[var(--teal)]"
                              : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)]"
                        }`}
                      >
                        {step.index}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--teal)]">
                        {step.tech}
                      </span>
                    </div>

                    <span className="mt-4 font-display text-lg font-bold text-[var(--text)]">
                      {step.layer}
                    </span>
                    <span className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                      {step.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Wide active station detail panel (fixed min-height prevents layout shift) */}
          <div
            role="tabpanel"
            id={`flow-panel-${activeStep.id}`}
            aria-labelledby={`flow-tab-${activeStep.id}`}
            className="surface-card mt-6 min-h-[220px] rounded-2xl p-7 lg:p-8"
          >
            <div key={activeStep.id} className="quiz-flow-panel-enter">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-sm font-bold text-[var(--amber)]">
                    {activeStep.index}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[var(--text)]">
                    {activeStep.layer}: {activeStep.title}
                  </h3>
                </div>
                <span className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-mono text-xs text-[var(--teal)]">
                  {activeStep.tech}
                </span>
              </div>

              <div className="mt-5 grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--teal)]">
                    What happens
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                    {activeStep.whatHappens}
                  </p>
                </div>

                <div className="lg:col-span-3">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--amber)]">
                    Skills used
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {activeStep.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs font-medium text-[var(--text)]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--teal)]">
                    Why it matters
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                    {activeStep.whyItMatters}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: Vertical path with details inline */}
        <ol className="relative mt-8 space-y-4 border-l border-[var(--border-strong)]/40 pl-6 md:hidden">
          {FLOW_STEPS.map((step, idx) => {
            const isActive = activeIndex === idx;
            return (
              <li key={step.id} className="relative">
                <button
                  type="button"
                  onClick={() => handleSelectStep(idx)}
                  aria-expanded={isActive}
                  className={`surface-card w-full rounded-2xl p-5 text-left transition-colors ${
                    isActive
                      ? "border-[var(--amber)] bg-[var(--surface-elevated)]"
                      : "border-[var(--border)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[2.02rem] top-5 h-3.5 w-3.5 rounded-full border-2 ${
                      isActive
                        ? "border-[var(--amber)] bg-[var(--amber)] shadow-[0_0_12px_rgba(255,180,84,0.8)]"
                        : "border-[var(--teal)] bg-[var(--bg)]"
                    }`}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[var(--amber)]">
                      {step.index} · {step.layer}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--teal)]">
                      {step.tech}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[var(--text)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {step.whatHappens}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {step.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-xs font-medium text-[var(--text)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <p className="mt-3 border-t border-[var(--border)] pt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    <strong className="font-semibold text-[var(--text)]">
                      Why it matters:
                    </strong>{" "}
                    {step.whyItMatters}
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
