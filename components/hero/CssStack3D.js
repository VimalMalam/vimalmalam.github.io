"use client";

import { useEffect, useRef, useState } from "react";
import { stackLayers } from "@/content/skills";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

function LayerIcon({ layerId }) {
  if (layerId === "interface") {
    return (
      <svg
        viewBox="0 0 40 40"
        className="h-7 w-7 shrink-0 text-[var(--teal)] sm:h-8 sm:w-8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <ellipse cx="20" cy="20" rx="15" ry="6" />
        <ellipse
          cx="20"
          cy="20"
          rx="15"
          ry="6"
          transform="rotate(60 20 20)"
        />
        <ellipse
          cx="20"
          cy="20"
          rx="15"
          ry="6"
          transform="rotate(120 20 20)"
        />
        <circle cx="20" cy="20" r="2.6" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (layerId === "api") {
    return (
      <svg
        viewBox="0 0 40 40"
        className="h-7 w-7 shrink-0 text-[var(--teal)] sm:h-8 sm:w-8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polygon points="20,4 34,12 34,28 20,36 6,28 6,12" />
        <text
          x="20"
          y="24"
          textAnchor="middle"
          fill="currentColor"
          stroke="none"
          fontSize="12"
          fontWeight="700"
          fontFamily="monospace"
        >
          {"{ }"}
        </text>
      </svg>
    );
  }

  if (layerId === "data") {
    return (
      <svg
        viewBox="0 0 40 40"
        className="h-7 w-7 shrink-0 text-[var(--teal)] sm:h-8 sm:w-8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <ellipse cx="20" cy="11" rx="12" ry="4.5" />
        <path d="M8 11v18c0 2.5 5.4 4.5 12 4.5s12-2 12-4.5V11" />
        <path d="M8 20c0 2.5 5.4 4.5 12 4.5s12-2 12-4.5" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 40 40"
      className="h-7 w-7 shrink-0 text-[var(--teal)] sm:h-8 sm:w-8"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="20" cy="24" r="3" fill="currentColor" stroke="none" />
      <path d="M12.5 18.5a10 10 0 0 1 15 0" />
      <path d="M8 13.5a16.5 16.5 0 0 1 24 0" />
      <line x1="11" y1="31" x2="29" y2="31" />
    </svg>
  );
}

const DEFAULT_ROT_X = 52;
const DEFAULT_ROT_Z = -26;

export function CssStack3D({ onActiveLayerChange }) {
  const { reducedMotion } = usePreferences();
  const { scrollToTarget } = useSmoothScroll();

  const containerRef = useRef(null);
  const rigRef = useRef(null);
  const pointerRef = useRef({
    active: false,
    dragging: false,
    axisLocked: null,
    moved: false,
    startX: 0,
    startY: 0,
    rotZOffset: 0,
    rotXOffset: 0,
  });

  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [hoveredId, setHoveredId] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  // Pause CSS animations when off-screen or tab is hidden
  useEffect(() => {
    const onVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);

    let observer = null;
    if (containerRef.current && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry) setInView(entry.isIntersecting);
        },
        { threshold: 0.05 }
      );
      observer.observe(containerRef.current);
    }

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
    };
  }, []);

  const applyTransform = (rotXOffset, rotZOffset) => {
    if (!rigRef.current) return;
    rigRef.current.style.transform = `rotateX(${DEFAULT_ROT_X + rotXOffset}deg) rotateZ(${DEFAULT_ROT_Z + rotZOffset}deg)`;
  };

  const resetTransform = () => {
    pointerRef.current.rotXOffset = 0;
    pointerRef.current.rotZOffset = 0;
    if (rigRef.current) {
      rigRef.current.style.transform = `rotateX(${DEFAULT_ROT_X}deg) rotateZ(${DEFAULT_ROT_Z}deg)`;
    }
  };

  const handlePointerMove = (e) => {
    if (reducedMotion) return;
    const p = pointerRef.current;

    if (p.dragging) {
      const dx = e.clientX - p.startX;
      const dy = e.clientY - p.startY;

      // On touch pointers, never hijack vertical page scrolling.
      if (e.pointerType === "touch") {
        if (!p.axisLocked) {
          if (Math.abs(dy) > 8 && Math.abs(dy) >= Math.abs(dx)) {
            p.dragging = false;
            p.axisLocked = "y";
            setIsDragging(false);
            return;
          }
          if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
            p.axisLocked = "x";
          } else {
            return;
          }
        }
        if (p.axisLocked === "y") return;
      }

      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        p.moved = true;
      }
      p.startX = e.clientX;
      p.startY = e.clientY;
      p.rotZOffset = Math.max(-34, Math.min(34, p.rotZOffset + dx * 0.25));
      p.rotXOffset = Math.max(-16, Math.min(16, p.rotXOffset - dy * 0.14));
      applyTransform(p.rotXOffset, p.rotZOffset);
      return;
    }

    // Subtle pointer tilt for desktop fine pointers
    if (e.pointerType === "mouse" && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      applyTransform(-ny * 8, nx * 12);
    }
  };

  const handlePointerDown = (e) => {
    if (reducedMotion) return;
    const p = pointerRef.current;
    p.dragging = true;
    p.axisLocked = null;
    p.moved = false;
    p.startX = e.clientX;
    p.startY = e.clientY;
    if (e.pointerType === "mouse") {
      setIsDragging(true);
    }
  };

  const handlePointerUp = () => {
    pointerRef.current.dragging = false;
    pointerRef.current.axisLocked = null;
    setIsDragging(false);
  };

  const handlePointerLeave = () => {
    pointerRef.current.dragging = false;
    pointerRef.current.axisLocked = null;
    setIsDragging(false);
    resetTransform();
    setHoveredId(null);
    onActiveLayerChange?.(null);
  };

  const handleLayerClick = (layer) => {
    if (pointerRef.current.moved) {
      pointerRef.current.moved = false;
      return;
    }
    scrollToTarget(layer.id === "interface" || layer.id === "api" || layer.id === "data" || layer.id === "notifications" ? "stack-explained" : layer.targetId);
  };

  const animationsPaused = reducedMotion || !inView || !tabVisible;

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Interactive 3D Stack layers: Interface, API, Data, and Notifications. Drag horizontally to tilt or select a layer."
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      className={`css-stack-stage relative mx-auto flex h-[300px] w-full max-w-[360px] touch-pan-y select-none items-center justify-center sm:h-[370px] sm:max-w-[440px] lg:h-[430px] lg:max-w-[470px] ${
        reducedMotion
          ? "cursor-default"
          : isDragging
            ? "cursor-grabbing"
            : "cursor-grab"
      } ${animationsPaused ? "css-stack-paused" : ""}`}
    >
      {/* Subtle ambient glow behind the stack */}
      <div
        aria-hidden="true"
        className="css-stack-glow pointer-events-none absolute inset-6 rounded-full"
      />

      {/* CSS 3D Isometric Rig */}
      <div className="css-stack-perspective relative h-full w-full">
        <div
          ref={rigRef}
          className={`css-stack-rig ${isDragging ? "css-stack-rig-dragging" : ""}`}
          style={{
            transform: `rotateX(${DEFAULT_ROT_X}deg) rotateZ(${DEFAULT_ROT_Z}deg)`,
          }}
        >
          {/* Vertical teal connection rails + glowing amber request pulses */}
          <div aria-hidden="true" className="css-stack-rails">
            {[0, 1, 2, 3].map((railIdx) => (
              <span
                key={railIdx}
                className={`css-stack-rail css-stack-rail-${railIdx}`}
              >
                {!reducedMotion && railIdx < 3 ? (
                  <span
                    className={`css-stack-pulse css-stack-pulse-${railIdx}`}
                  />
                ) : null}
              </span>
            ))}
          </div>

          {/* 4 Stacked Glass Trays */}
          {stackLayers.map((layer, idx) => {
            const isHovered = hoveredId === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => handleLayerClick(layer)}
                onPointerEnter={() => {
                  setHoveredId(layer.id);
                  onActiveLayerChange?.(layer);
                }}
                onPointerLeave={() => {
                  setHoveredId(null);
                  onActiveLayerChange?.(null);
                }}
                onFocus={() => {
                  setHoveredId(layer.id);
                  onActiveLayerChange?.(layer);
                }}
                onBlur={() => {
                  setHoveredId(null);
                  onActiveLayerChange?.(null);
                }}
                style={{
                  "--layer-idx": 3 - idx,
                  "--layer-delay": `${idx * 70}ms`,
                }}
                className={`css-stack-tray group ${
                  isHovered ? "css-stack-tray-active" : ""
                } ${reducedMotion ? "" : "css-stack-tray-float"}`}
              >
                <span className="css-stack-tray-edge" aria-hidden="true" />
                <span className="css-stack-tray-surface">
                  <span className="flex items-start justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-[var(--amber)] sm:text-[11px]">
                      LAYER {layer.index}
                    </span>
                    <LayerIcon layerId={layer.id} />
                  </span>

                  <span className="block h-px w-full bg-[var(--border)]" />

                  <span className="flex items-end justify-between gap-2 text-left">
                    <span className="min-w-0">
                      <span className="block font-display text-lg font-extrabold uppercase leading-tight tracking-tight text-[var(--text)] sm:text-2xl">
                        {layer.name}
                      </span>
                      <span className="mt-0.5 block truncate font-mono text-[11px] font-semibold text-[var(--teal)] sm:text-xs">
                        {layer.tech}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="mb-1 h-2 w-2 shrink-0 rounded-full bg-[var(--amber)] shadow-[0_0_10px_#ffb454]"
                    />
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
