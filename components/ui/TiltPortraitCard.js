"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";

export function TiltPortraitCard({ photo, location }) {
  const { reducedMotion } = usePreferences();
  const wrapperRef = useRef(null);
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const rectRef = useRef(null);
  const rafRef = useRef(0);
  const pointerRef = useRef({ px: 0.5, py: 0.5, active: false });

  useEffect(() => {
    const resetVisuals = () => {
      if (cardRef.current) {
        cardRef.current.style.transition =
          "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)";
        cardRef.current.style.transform =
          "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
      }
      if (glareRef.current) {
        glareRef.current.style.opacity = "0";
      }
    };

    if (reducedMotion) {
      resetVisuals();
    }

    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [reducedMotion]);

  const flushFrame = () => {
    rafRef.current = 0;
    const card = cardRef.current;
    const glare = glareRef.current;
    if (!card) return;

    const { px, py, active } = pointerRef.current;
    if (!active) {
      card.style.transition = "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)";
      card.style.transform = "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
      if (glare) glare.style.opacity = "0";
      return;
    }

    const rx = (0.5 - py) * 11;
    const ry = (px - 0.5) * 11;
    card.style.transition = "transform 90ms ease-out";
    card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.016, 1.016, 1.016)`;

    if (glare) {
      // Translate a pre-painted radial gradient on the GPU — avoids repainting gradients every frame.
      const tx = (px - 0.5) * 90;
      const ty = (py - 0.5) * 90;
      glare.style.transform = `translate3d(${tx.toFixed(1)}%, ${ty.toFixed(1)}%, 0)`;
      glare.style.opacity = "1";
    }
  };

  const canTilt = () => {
    if (reducedMotion) return false;
    if (typeof window === "undefined") return false;
    if (window.matchMedia?.("(hover: none)").matches) return false;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
    return true;
  };

  const handlePointerEnter = () => {
    if (!canTilt() || !wrapperRef.current) return;
    rectRef.current = wrapperRef.current.getBoundingClientRect();
  };

  const handlePointerMove = (e) => {
    if (!canTilt() || !wrapperRef.current) return;
    const rect = rectRef.current || wrapperRef.current.getBoundingClientRect();
    rectRef.current = rect;
    if (!rect.width || !rect.height) return;

    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    pointerRef.current = { px, py, active: true };

    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(flushFrame);
    }
  };

  const handlePointerLeave = () => {
    rectRef.current = null;
    pointerRef.current = { px: 0.5, py: 0.5, active: false };
    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(flushFrame);
    }
  };

  return (
    <div
      ref={wrapperRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: "1100px" }}
      className="relative mx-auto max-w-[340px] lg:mx-0 lg:max-w-none"
    >
      <div
        ref={cardRef}
        style={{ transform: "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)" }}
        className="surface-card group relative overflow-hidden rounded-2xl p-3.5 transition-colors will-change-transform hover:border-[var(--border-strong)]"
      >
        {/* Subtle technical corner ticks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-2 top-2 h-2.5 w-2.5 border-l border-t border-[var(--teal)]/50"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2 top-2 h-2.5 w-2.5 border-r border-t border-[var(--teal)]/50"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-[var(--teal)]/50"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-[var(--teal)]/50"
        />

        <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
          <span>Vimal Malam // Profile</span>
          <span className="inline-flex items-center gap-1.5 text-[var(--teal)]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--teal)]"
            />
            IMG_01
          </span>
        </div>

        <div className="relative mx-auto flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-[var(--bg)]/60 p-3 ring-1 ring-inset ring-[var(--border)]">
          <div className="relative aspect-square w-full overflow-hidden rounded-full ring-2 ring-[var(--teal)]/25">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 768px) 92vw, 340px"
              className="h-full w-full object-cover object-top"
            />
          </div>

          {/* Pre-painted GPU specular highlight layer */}
          <div
            ref={glareRef}
            aria-hidden="true"
            style={{
              opacity: 0,
              background:
                "radial-gradient(circle, rgba(232, 240, 244, 0.22) 0%, rgba(43, 179, 184, 0.08) 38%, transparent 68%)",
              transition: "opacity 240ms ease",
              willChange: "transform, opacity",
            }}
            className="pointer-events-none absolute -inset-1/3"
          />
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 px-1 text-sm text-[var(--text-muted)]">
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <MapPin
              className="h-3.5 w-3.5 shrink-0 text-[var(--teal)]"
              aria-hidden="true"
            />
            <span className="truncate">{location}</span>
          </span>
          <span className="shrink-0 rounded border border-[var(--border)] bg-[var(--bg)]/70 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--amber)]">
            Full-Stack
          </span>
        </div>
      </div>
    </div>
  );
}
