"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { usePreferences } from "@/components/providers/PreferencesProvider";

const INTRO_STORAGE_KEY = "vm_hero_intro_seen";

const WIREFRAME_LAYERS = [
  { id: "01", label: "INTERFACE", y: 28 },
  { id: "02", label: "API", y: 68 },
  { id: "03", label: "DATA", y: 108 },
  { id: "04", label: "NOTIFICATIONS", y: 148 },
];

export function IntroOverlay() {
  const { reducedMotion } = usePreferences();
  const [visible, setVisible] = useState(false);
  const overlayRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;

    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
    } catch {
      alreadySeen = false;
    }
    if (alreadySeen) return;

    const rafId = window.requestAnimationFrame(() => {
      setVisible(true);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  useEffect(() => {
    if (!visible || !overlayRef.current) return;

    const finishIntro = () => {
      try {
        window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
      } catch {
        // Ignore storage errors in private browsing.
      }
      setVisible(false);
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: finishIntro,
      });
      timelineRef.current = tl;

      tl.fromTo(
        ".intro-layer-rect",
        { strokeDashoffset: 360, opacity: 0.2 },
        {
          strokeDashoffset: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.08,
          ease: "power2.out",
        }
      )
        .fromTo(
          ".intro-pulse-line",
          { strokeDashoffset: 160, opacity: 0 },
          {
            strokeDashoffset: 0,
            opacity: 1,
            duration: 0.3,
            ease: "power2.inOut",
          },
          "-=0.25"
        )
        .fromTo(
          ".intro-layer-label",
          { opacity: 0, x: -8 },
          { opacity: 1, x: 0, duration: 0.25, stagger: 0.04 },
          "-=0.3"
        )
        .to(overlayRef.current, {
          yPercent: -100,
          opacity: 0,
          duration: 0.42,
          ease: "power3.inOut",
          delay: 0.14,
        });
    }, overlayRef);

    const skip = () => {
      timelineRef.current?.kill();
      finishIntro();
    };

    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("pointerdown", skip, { once: true });

    return () => {
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
      ctx.revert();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B1424]/95 px-6 text-[#E8F0F4] backdrop-blur-md"
    >
      <div className="w-full max-w-sm">
        <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#2BB3B8]">
          <span>Vimal Malam // Stack</span>
          <span className="text-[#FFB454]">Init</span>
        </div>

        <svg
          viewBox="0 0 320 192"
          className="w-full overflow-visible"
          fill="none"
        >
          <line
            x1="160"
            y1="16"
            x2="160"
            y2="176"
            stroke="#FFB454"
            strokeWidth="1.5"
            strokeDasharray="160"
            strokeDashoffset="160"
            className="intro-pulse-line"
          />

          {WIREFRAME_LAYERS.map((layer) => (
            <g key={layer.id}>
              <rect
                x="24"
                y={layer.y}
                width="272"
                height="28"
                rx="6"
                stroke="#2BB3B8"
                strokeWidth="1.25"
                strokeDasharray="360"
                strokeDashoffset="360"
                fill="rgba(21, 36, 58, 0.55)"
                className="intro-layer-rect"
              />
              <text
                x="40"
                y={layer.y + 18}
                fill="#FFB454"
                fontSize="10"
                fontFamily="monospace"
                className="intro-layer-label"
              >
                {layer.id}
              </text>
              <text
                x="66"
                y={layer.y + 18}
                fill="#E8F0F4"
                fontSize="11"
                fontWeight="600"
                letterSpacing="1.6"
                fontFamily="sans-serif"
                className="intro-layer-label"
              >
                {layer.label}
              </text>
            </g>
          ))}
        </svg>

        <p className="mt-5 text-center font-mono text-[11px] tracking-wider text-[#A3B7C6]">
          Press any key or tap to skip
        </p>
      </div>
    </div>
  );
}
