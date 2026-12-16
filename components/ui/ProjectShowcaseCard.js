"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { ProjectCaseStudyLink } from "@/components/ui/ProjectCaseStudyLink";
import { scheduleIdleSetup } from "@/lib/scheduleScroll";

gsap.registerPlugin(ScrollTrigger);

export function ProjectShowcaseCard({ project, index }) {
  const { reducedMotion } = usePreferences();
  const cardRef = useRef(null);
  const frameRef = useRef(null);
  const revealRef = useRef(null);
  const badgeRef = useRef(null);
  const [badgeVisible, setBadgeVisible] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    const frame = frameRef.current;
    const reveal = revealRef.current;
    if (!card || !frame || reducedMotion) return;

    let ctx = null;
    const cancelSetup = scheduleIdleSetup(() => {
      ctx = gsap.context(() => {
        gsap.fromTo(
          frame,
          {
            transformPerspective: 1400,
            rotateX: 5,
            scale: 0.96,
          },
          {
            rotateX: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              end: "center 55%",
              scrub: 0.6,
            },
          }
        );

        if (reveal) {
          gsap.fromTo(
            reveal,
            { clipPath: "inset(8% 0% 8% 0% round 12px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 12px)",
              ease: "power2.out",
              scrollTrigger: {
                trigger: reveal,
                start: "top 85%",
                end: "center 60%",
                scrub: 0.5,
              },
            }
          );
        }
      }, card);
    }, 110);

    return () => {
      cancelSetup();
      ctx?.revert();
    };
  }, [reducedMotion]);

  const handlePointerMove = (e) => {
    if (reducedMotion || !badgeRef.current) return;
    if (window.matchMedia && window.matchMedia("(hover: none)").matches) return;
    if (!badgeVisible) setBadgeVisible(true);

    gsap.to(badgeRef.current, {
      x: e.clientX + 16,
      y: e.clientY + 16,
      duration: 0.16,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handlePointerLeave = () => {
    setBadgeVisible(false);
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="lg:sticky lg:top-24"
    >
      {/* Floating desktop View badge */}
      {!reducedMotion ? (
        <div
          ref={badgeRef}
          aria-hidden="true"
          className={`pointer-events-none fixed left-0 top-0 z-50 hidden items-center gap-1.5 rounded-full bg-[var(--amber)] px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[var(--amber-text)] shadow-lg transition-opacity duration-150 md:inline-flex ${
            badgeVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <span>View</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </div>
      ) : null}

      <div
        ref={frameRef}
        className="surface-card rounded-2xl p-6 sm:p-8"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-semibold text-[var(--amber)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-0.5 font-mono text-xs text-[var(--teal)]">
                {project.permissionGranted && project.screenshots.length > 0
                  ? "Case study"
                  : "Text case study"}
              </span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold text-[var(--text)] sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[var(--teal)]">
              {project.subtitle}
            </p>

            <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
              {project.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--text-muted)]"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-7">
              <ProjectCaseStudyLink
                slug={project.slug}
                title={project.title}
              />
            </div>
          </div>

          <div ref={revealRef} className="lg:col-span-5">
            {project.permissionGranted && project.screenshots.length > 0 ? (
              <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
                <Image
                  src={project.screenshots[0].src}
                  alt={project.screenshots[0].alt}
                  width={1200}
                  height={750}
                  className="h-auto w-full object-cover"
                />
              </div>
            ) : (
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-5">
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--teal)]">
                  Architecture highlights
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-[var(--text-muted)]">
                  {project.howItWorks.slice(0, 3).map((step) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--amber)]"
                        aria-hidden="true"
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
