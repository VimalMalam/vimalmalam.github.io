"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, FileText, Move3d } from "lucide-react";
import { profileContent } from "@/content/profile";
import { stackLayers } from "@/content/skills";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useSharedStack } from "@/components/stack/SharedStackProvider";
import { IntroOverlay } from "@/components/hero/IntroOverlay";
import { StackStaticPreview } from "@/components/stack/StackStaticPreview";

const ROTATING_ROLES = ["Developer", "Engineer", "Builder"];

export function HeroSection() {
  const { hero } = profileContent;
  const { reducedMotion } = usePreferences();
  const { scrollToTarget } = useSmoothScroll();
  const {
    tier,
    heroStageRef,
    heroHeadingRef,
    dragStateRef,
    activeHeroLayer,
  } = useSharedStack();

  const roleRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      if (!roleRef.current) return;
      gsap.to(roleRef.current, {
        yPercent: -35,
        opacity: 0,
        duration: 0.22,
        ease: "power2.in",
        onComplete: () => {
          setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
          if (roleRef.current) {
            gsap.fromTo(
              roleRef.current,
              { yPercent: 35, opacity: 0 },
              {
                yPercent: 0,
                opacity: 1,
                duration: 0.28,
                ease: "power2.out",
              }
            );
          }
        },
      });
    }, 2600);

    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const handlePointerDown = (e) => {
    if (tier === "static") return;
    dragStateRef.current.dragging = true;
    dragStateRef.current.moved = false;
    dragStateRef.current.startX = e.clientX;
    dragStateRef.current.startY = e.clientY;
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!dragStateRef.current.dragging) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragStateRef.current.moved = true;
    }
    dragStateRef.current.startX = e.clientX;
    dragStateRef.current.startY = e.clientY;

    dragStateRef.current.rotY = Math.max(
      -1.35,
      Math.min(1.35, dragStateRef.current.rotY + dx * 0.0075)
    );
    dragStateRef.current.targetRestY = dragStateRef.current.rotY * 0.35;
    dragStateRef.current.rotX = Math.max(
      -0.55,
      Math.min(0.55, dragStateRef.current.rotX + dy * 0.0055)
    );
  };

  const handlePointerUp = () => {
    dragStateRef.current.dragging = false;
    setIsDragging(false);
  };

  return (
    <>
      <IntroOverlay />

      <section
        id="home"
        className="relative overflow-hidden border-b border-[var(--border)]"
      >
        <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-between px-4 pb-6 pt-5 sm:px-6 sm:pb-8 sm:pt-7 lg:px-8">
          {/* Top coordinate bar */}
          <div className="relative z-30 flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--teal)]">
              {hero.eyebrow}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1 font-mono text-[11px] text-[var(--text-muted)] backdrop-blur-sm">
              <Move3d
                className="h-3.5 w-3.5 text-[var(--amber)]"
                aria-hidden="true"
              />
              <span>
                {tier === "static"
                  ? "Architecture // Static Stack"
                  : activeHeroLayer
                    ? `${activeHeroLayer.index} ${activeHeroLayer.name} · ${activeHeroLayer.tech}`
                    : "Drag Stack to orbit · Click layer"}
              </span>
            </div>
          </div>

          {/* Center depth stage: full-width name + overlapping 3D Stack */}
          <div className="relative my-auto flex min-h-[440px] flex-col justify-center py-4 sm:min-h-[460px] sm:py-6 md:min-h-[420px]">
            <h1
              ref={heroHeadingRef}
              className="relative z-10 select-none font-display font-extrabold uppercase leading-[0.86] tracking-[-0.045em] text-[var(--text)]"
            >
              <span
                data-occlude-line="1"
                className="block text-[clamp(3.4rem,12.5vw,10.25rem)]"
              >
                Vimal
              </span>
              <span
                data-occlude-line="2"
                className="block text-[clamp(3.4rem,12.5vw,10.25rem)]"
              >
                Malam
              </span>
            </h1>

            {tier !== "static" ? (
              <div
                ref={heroStageRef}
                role="region"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onPointerLeave={handlePointerUp}
                aria-label="Interactive 3D Stack viewport. Drag to rotate or click a layer to jump to its section."
                className={`relative z-20 -mt-8 h-[310px] w-full touch-pan-y select-none sm:-mt-14 sm:h-[340px] md:absolute md:inset-0 md:mt-0 md:h-full ${
                  isDragging ? "cursor-grabbing" : "cursor-grab"
                }`}
              />
            ) : (
              <div className="relative z-20 mt-4 w-full md:absolute md:right-0 md:top-1/2 md:mt-0 md:w-[440px] md:-translate-y-1/2">
                <StackStaticPreview compact />
              </div>
            )}
          </div>

          {/* Bottom row: rotating role, summary, CTAs, accessible layer index */}
          <div className="relative z-30 grid gap-6 border-t border-[var(--border)] pt-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-baseline gap-2.5 font-display text-2xl font-bold sm:text-3xl">
                <span className="text-[var(--text)]">Full Stack</span>
                <span className="inline-block overflow-hidden align-bottom text-[var(--teal)]">
                  <span ref={roleRef} className="inline-block">
                    {reducedMotion ? "Developer" : ROTATING_ROLES[roleIndex]}
                  </span>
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
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)]/90 px-5 py-2.5 text-sm font-semibold text-[var(--text)] backdrop-blur-sm hover:border-[var(--border-strong)]"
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
                  const active = activeHeroLayer?.id === layer.id;
                  return (
                    <a
                      key={layer.id}
                      href={`/#${layer.targetId}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToTarget(layer.targetId);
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
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
