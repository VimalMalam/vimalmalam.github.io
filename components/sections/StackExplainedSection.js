"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { stackLayers } from "@/content/skills";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useSharedStack } from "@/components/stack/SharedStackProvider";
import { StackStaticPreview } from "@/components/stack/StackStaticPreview";
import {
  scheduleIdleSetup,
  scheduleScrollTriggerRefresh,
} from "@/lib/scheduleScroll";

gsap.registerPlugin(ScrollTrigger);

export function StackExplainedSection() {
  const { reducedMotion } = usePreferences();
  const { scrollToY } = useSmoothScroll();
  const {
    tier,
    explainedStageRef,
    explainedStateRef,
    activeExplainedIndex,
    setActiveExplainedIndex,
  } = useSharedStack();

  const pinSectionRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const el = pinSectionRef.current;
    if (!el || reducedMotion || tier === "static") {
      explainedStateRef.current.isActive = false;
      return;
    }

    let ctx = null;
    const cancelSetup = scheduleIdleSetup(() => {
      ctx = gsap.context(() => {
        const isPhone = window.innerWidth < 768;
        const st = ScrollTrigger.create({
          trigger: el,
          start: "top 64px",
          end: isPhone ? "+=135%" : "+=240%",
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          refreshPriority: 10,
          onUpdate: (self) => {
            explainedStateRef.current.progress = self.progress;
            explainedStateRef.current.isActive = true;
            const idx = Math.min(
              stackLayers.length - 1,
              Math.floor(self.progress * stackLayers.length * 0.999)
            );
            if (explainedStateRef.current.activeIndex !== idx) {
              explainedStateRef.current.activeIndex = idx;
              setActiveExplainedIndex(idx);
            }
          },
          onLeave: () => {
            explainedStateRef.current.isActive = false;
          },
          onLeaveBack: () => {
            explainedStateRef.current.isActive = false;
          },
        });
        triggerRef.current = st;
      }, el);

      scheduleScrollTriggerRefresh(60);
    }, 60);

    return () => {
      cancelSetup();
      triggerRef.current = null;
      ctx?.revert();
    };
  }, [reducedMotion, tier, explainedStateRef, setActiveExplainedIndex]);

  const jumpToLayer = (idx) => {
    setActiveExplainedIndex(idx);
    explainedStateRef.current.activeIndex = idx;
    const st = triggerRef.current;
    if (st && typeof st.start === "number" && typeof st.end === "number") {
      const targetProgress = (idx + 0.15) / stackLayers.length;
      const y = st.start + (st.end - st.start) * targetProgress;
      scrollToY(y);
    }
  };

  const activeLayer = stackLayers[activeExplainedIndex] || stackLayers[0];

  return (
    <section
      id="stack-explained"
      ref={pinSectionRef}
      className="relative z-10 border-b border-[var(--border)] bg-[var(--bg)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--teal)]">
            03 // The Stack Explained
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text)] sm:text-4xl">
            How every layer works together
          </h2>
        </div>

        {tier === "static" || reducedMotion ? (
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-4 lg:col-span-7">
              {stackLayers.map((layer) => (
                <article
                  key={layer.id}
                  className="surface-card rounded-2xl p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-[var(--amber)]">
                      {layer.index}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[var(--text)]">
                      {layer.name} — {layer.tech}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    {layer.description}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-[var(--text-muted)]">
                    {layer.workHighlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--teal)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <div className="lg:col-span-5">
              <StackStaticPreview />
            </div>
          </div>
        ) : (
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Active Layer Controls & Details Card */}
            <div className="order-2 space-y-4 lg:order-1 lg:col-span-6">
              <div
                role="tablist"
                aria-label="Inspect stack layers"
                className="flex flex-wrap gap-2"
              >
                {stackLayers.map((layer, idx) => {
                  const selected = activeExplainedIndex === idx;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => jumpToLayer(idx)}
                      className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-colors ${
                        selected
                          ? "border-[var(--amber)] bg-[var(--surface-elevated)] text-[var(--text)]"
                          : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <span className="mr-1.5 text-[var(--amber)]">
                        {layer.index}
                      </span>
                      <span>{layer.name}</span>
                    </button>
                  );
                })}
              </div>

              <article className="surface-card rounded-2xl p-5 sm:p-7">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-sm font-semibold text-[var(--amber)]">
                      {activeLayer.index}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[var(--text)] sm:text-2xl">
                      {activeLayer.name}
                    </h3>
                  </div>
                  <span className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--teal)]">
                    {activeLayer.tech}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:mt-4 sm:text-base">
                  {activeLayer.description}
                </p>

                <div className="mt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--teal)]">
                    Core skills
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {activeLayer.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs font-medium text-[var(--text)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 border-t border-[var(--border)] pt-3.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--amber)]">
                    Production work
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-muted)] sm:text-sm">
                    {activeLayer.workHighlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--teal)]"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>

              <p className="font-mono text-xs text-[var(--text-muted)]">
                Scroll to move the 3D camera across all four layers (
                {String(activeExplainedIndex + 1).padStart(2, "0")} / 04)
              </p>
            </div>

            {/* 3D Target Viewport tracked & clipped by SharedStackCanvas */}
            <div className="order-1 lg:order-2 lg:col-span-6">
              <div
                ref={explainedStageRef}
                aria-hidden="true"
                className="h-[220px] w-full rounded-2xl border border-[var(--border)]/60 bg-[var(--bg)]/35 sm:h-[290px] lg:h-[470px]"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
