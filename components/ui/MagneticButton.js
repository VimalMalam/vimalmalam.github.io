"use client";

import { useRef } from "react";
import gsap from "gsap";
import { usePreferences } from "@/components/providers/PreferencesProvider";

export function MagneticButton({ children, className = "" }) {
  const { reducedMotion } = usePreferences();
  const wrapRef = useRef(null);

  const handlePointerMove = (e) => {
    if (reducedMotion || !wrapRef.current) return;
    if (window.matchMedia && window.matchMedia("(hover: none)").matches) return;

    const rect = wrapRef.current.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 12;

    gsap.to(wrapRef.current, {
      x: dx,
      y: dy,
      duration: 0.24,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handlePointerLeave = () => {
    if (!wrapRef.current) return;
    gsap.to(wrapRef.current, {
      x: 0,
      y: 0,
      duration: 0.38,
      ease: "elastic.out(1, 0.55)",
      overwrite: "auto",
    });
  };

  return (
    <span
      ref={wrapRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </span>
  );
}
