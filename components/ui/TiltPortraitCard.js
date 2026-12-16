"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";

export function TiltPortraitCard({ photo, location }) {
  const { reducedMotion } = usePreferences();
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({
    rx: 0,
    ry: 0,
    glareX: 50,
    glareY: 50,
    active: false,
  });

  const handlePointerMove = (e) => {
    if (reducedMotion || !cardRef.current) return;
    if (window.matchMedia && window.matchMedia("(hover: none)").matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 14;
    const ry = (px - 0.5) * 14;

    setTilt({
      rx,
      ry,
      glareX: Math.round(px * 100),
      glareY: Math.round(py * 100),
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, glareX: 50, glareY: 50, active: false });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: "1200px" }}
      className="relative"
    >
      <div
        style={
          reducedMotion
            ? undefined
            : {
                transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale3d(${
                  tilt.active ? "1.015, 1.015, 1.015" : "1, 1, 1"
                })`,
                transition: tilt.active
                  ? "transform 120ms ease-out"
                  : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
                transformStyle: "preserve-3d",
              }
        }
        className="surface-card relative overflow-hidden rounded-2xl p-3"
      >
        {/* Subtle CAD framing details */}
        <div className="mb-2 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
          <span>Vimal Malam // Profile</span>
          <span className="text-[var(--teal)]">IMG_01</span>
        </div>

        <div className="relative aspect-square overflow-hidden rounded-xl bg-[var(--bg)]">
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(max-width: 768px) 92vw, 340px"
            className="h-full w-full object-cover object-top"
          />

          {/* Dynamic specular light reflection */}
          {!reducedMotion ? (
            <div
              aria-hidden="true"
              style={{
                opacity: tilt.active ? 1 : 0,
                background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(232, 240, 244, 0.24), transparent 58%)`,
                transition: "opacity 220ms ease",
              }}
              className="pointer-events-none absolute inset-0"
            />
          ) : null}
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 px-1 text-sm text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-2">
            <MapPin
              className="h-4 w-4 shrink-0 text-[var(--teal)]"
              aria-hidden="true"
            />
            <span>{location}</span>
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--amber)]">
            3D Card
          </span>
        </div>
      </div>
    </div>
  );
}
