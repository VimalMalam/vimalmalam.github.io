"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useDeviceTier } from "@/lib/useDeviceTier";
import { stackLayers } from "@/content/skills";

const SharedStackCanvas = dynamic(
  () => import("@/components/stack/SharedStackCanvas"),
  { ssr: false }
);

const SharedStackContext = createContext(null);

export function SharedStackProvider({ children }) {
  const { tier, hardwareTier, dpr, hardwareDpr } = useDeviceTier();
  const rootRef = useRef(null);
  const heroStageRef = useRef(null);
  const heroHeadingRef = useRef(null);
  const explainedStageRef = useRef(null);

  const [activeHeroLayerId, setActiveHeroLayerId] = useState(null);
  const [activeExplainedIndex, setActiveExplainedIndex] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);
  const [canvasEverMounted, setCanvasEverMounted] = useState(false);

  // Keep the WebGL context mounted once created so toggling Reduce Motion
  // pauses/resumes instantly instead of destroying and recompiling all shaders.
  useEffect(() => {
    if (tier === "static" || webglFailed || canvasEverMounted) return;
    const rafId = window.requestAnimationFrame(() => {
      setCanvasEverMounted(true);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [tier, webglFailed, canvasEverMounted]);

  const explainedStateRef = useRef({
    progress: 0,
    activeIndex: 0,
    isActive: false,
  });

  const dragStateRef = useRef({
    dragging: false,
    moved: false,
    startX: 0,
    startY: 0,
    rotX: 0,
    rotY: 0,
    targetRestY: 0,
  });

  const effectiveTier = webglFailed ? "static" : tier;
  const shouldKeepCanvasMounted =
    !webglFailed &&
    hardwareTier !== "static" &&
    (effectiveTier !== "static" || canvasEverMounted);

  const value = {
    tier: effectiveTier,
    dpr,
    rootRef,
    heroStageRef,
    heroHeadingRef,
    explainedStageRef,
    dragStateRef,
    explainedStateRef,
    activeHeroLayerId,
    setActiveHeroLayerId,
    activeExplainedIndex,
    setActiveExplainedIndex,
    activeHeroLayer:
      stackLayers.find((layer) => layer.id === activeHeroLayerId) ?? null,
  };

  return (
    <SharedStackContext.Provider value={value}>
      <div ref={rootRef} className="relative">
        {shouldKeepCanvasMounted ? (
          <SharedStackCanvas
            tier={hardwareTier}
            dpr={hardwareDpr}
            paused={effectiveTier === "static"}
            rootRef={rootRef}
            heroStageRef={heroStageRef}
            heroHeadingRef={heroHeadingRef}
            explainedStageRef={explainedStageRef}
            dragStateRef={dragStateRef}
            explainedStateRef={explainedStateRef}
            activeHeroLayerId={activeHeroLayerId}
            activeExplainedIndex={activeExplainedIndex}
            onHoverHeroLayer={setActiveHeroLayerId}
            onWebglError={() => setWebglFailed(true)}
          />
        ) : null}
        {children}
      </div>
    </SharedStackContext.Provider>
  );
}

export function useSharedStack() {
  const ctx = useContext(SharedStackContext);
  if (!ctx) {
    throw new Error("useSharedStack must be used inside SharedStackProvider");
  }
  return ctx;
}
