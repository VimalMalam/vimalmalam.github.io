"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, FileText, Move3d } from "lucide-react";
import { profileContent } from "@/content/profile";
import { stackLayers } from "@/content/skills";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { CssStack3D } from "@/components/hero/CssStack3D";

const ROTATING_ROLES = ["Developer", "Engineer", "Builder"];

export function HeroSection() {
  const { hero } = profileContent;
  const { reducedMotion } = usePreferences();
  const { scrollToTarget } = useSmoothScroll();

  const [roleIndex, setRoleIndex] = useState(0);
  const [activeLayer, setActiveLayer] = useState(null);

  useEffect(() => {
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <section
      id="home"
      className="relative overflow-x-clip border-b border-[var(--border)]"
    >
      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-between px-4 pb-6 pt-5 sm:px-6 sm:pb-8 sm:pt-7 lg:px-8">
        {/* Top coordinate bar */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--teal)]">
            {hero.eyebrow}
          </p>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]">
            <Move3d
              className="h-3.5 w-3.5 text-[var(--amber)]"
              aria-hidden="true"
            />
            <span>
              {reducedMotion
                ? "Architecture // Static Stack"
                : activeLayer
                  ? `${activeLayer.index} ${activeLayer.name} · ${activeLayer.tech}`
                  : "Drag Stack to tilt · Click layer"}
            </span>
          </div>
        </div>

        {/* Center hero: name left + pure CSS 3D Stack right */}
        <div className="relative my-auto grid items-center gap-6 py-4 md:mt-6 md:grid-cols-12 md:gap-6 lg:py-6">
          <div className="relative z-10 md:col-span-6 lg:col-span-7">
            <h1 className="select-none font-display font-extrabold uppercase leading-[0.88] tracking-[-0.045em] text-[var(--text)]">
              <span className="block text-[clamp(3.3rem,12vw,9.4rem)]">
                Vimal
              </span>
              <span className="block text-[clamp(3.3rem,12vw,9.4rem)]">
                Malam
              </span>
            </h1>
          </div>

          <div className="relative z-20 pt-2 md:col-span-6 md:pt-0 lg:col-span-5">
            <CssStack3D onActiveLayerChange={setActiveLayer} />
          </div>
        </div>

        {/* Bottom row: role, summary, CTAs, accessible layer index */}
        <div className="relative z-20 grid gap-6 border-t border-[var(--border)] pt-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-baseline gap-2.5 font-display text-2xl font-bold sm:text-3xl">
              <span className="text-[var(--text)]">Full Stack</span>
              <span
                key={reducedMotion ? "static" : roleIndex}
                className={`inline-block text-[var(--teal)] ${
                  reducedMotion ? "" : "role-swap"
                }`}
              >
                {reducedMotion ? "Developer" : ROTATING_ROLES[roleIndex]}
              </span>
            </div>

            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {hero.summary}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3.5">
              <Link
                href={hero.primaryCta.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("projects");
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--teal)] px-5 py-2.5 text-sm font-semibold text-[var(--teal-text)] transition-opacity hover:opacity-90"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href={hero.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] hover:border-[var(--border-strong)]"
              >
                <FileText
                  className="h-4 w-4 text-[var(--teal)]"
                  aria-hidden="true"
                />
                <span>{hero.secondaryCta.label}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              The Stack Layers
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {stackLayers.map((layer) => {
                const active = activeLayer?.id === layer.id;
                return (
                  <Link
                    key={layer.id}
                    href="/#stack-explained"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToTarget("stack-explained");
                    }}
                    className={`rounded-xl border px-3 py-2 text-left transition-colors ${
                      active
                        ? "border-[var(--amber)] bg-[var(--surface-elevated)]"
                        : "border-[var(--border)] bg-[var(--surface)]/80 hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <span className="block font-mono text-[11px] text-[var(--amber)]">
                      {layer.index}
                    </span>
                    <span className="block font-display text-sm font-semibold text-[var(--text)]">
                      {layer.name}
                    </span>
                    <span className="block truncate font-mono text-[11px] text-[var(--teal)]">
                      {layer.tech}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
