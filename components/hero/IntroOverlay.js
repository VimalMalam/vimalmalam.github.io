"use client";

import { useEffect, useState } from "react";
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
    if (!visible) return;

    const finishIntro = () => {
      try {
        window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
      } catch {
        // Ignore storage errors in private browsing.
      }
      setVisible(false);
    };

    const timer = window.setTimeout(finishIntro, 1300);
    window.addEventListener("keydown", finishIntro, { once: true });
    window.addEventListener("pointerdown", finishIntro, { once: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", finishIntro);
      window.removeEventListener("pointerdown", finishIntro);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="intro-overlay fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B1424]/95 px-6 text-[#E8F0F4] backdrop-blur-md"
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
            className="intro-pulse-line"
          />

          {WIREFRAME_LAYERS.map((layer, idx) => (
            <g
              key={layer.id}
              className="intro-layer-group"
              style={{ animationDelay: `${idx * 70}ms` }}
            >
              <rect
                x="24"
                y={layer.y}
                width="272"
                height="28"
                rx="6"
                stroke="#2BB3B8"
                strokeWidth="1.25"
                fill="rgba(21, 36, 58, 0.55)"
              />
              <text
                x="40"
                y={layer.y + 18}
                fill="#FFB454"
                fontSize="10"
                fontFamily="monospace"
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
