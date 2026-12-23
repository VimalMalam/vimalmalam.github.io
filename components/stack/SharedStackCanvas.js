"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { SharedStackAssembly } from "@/components/stack/SharedStackAssembly";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

export default function SharedStackCanvas({
  tier,
  dpr,
  paused = false,
  rootRef,
  heroStageRef,
  heroHeadingRef,
  explainedStageRef,
  dragStateRef,
  explainedStateRef,
  activeHeroLayerId,
  activeExplainedIndex,
  onHoverHeroLayer,
  onWebglError,
}) {
  const { theme } = usePreferences();
  const { scrollToTarget } = useSmoothScroll();
  const overlayWrapRef = useRef(null);
  const [heroVisible, setHeroVisible] = useState(true);
  const [explainedVisible, setExplainedVisible] = useState(false);
  const [isTabActive, setIsTabActive] = useState(true);

  useEffect(() => {
    const onVisibility = () => {
      setIsTabActive(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);

    let heroObs = null;
    if (heroStageRef?.current && typeof IntersectionObserver !== "undefined") {
      heroObs = new IntersectionObserver(
        ([entry]) => {
          if (entry) setHeroVisible(entry.isIntersecting);
        },
        { threshold: 0.02 }
      );
      heroObs.observe(heroStageRef.current);
    }

    let expObs = null;
    if (
      explainedStageRef?.current &&
      typeof IntersectionObserver !== "undefined"
    ) {
      expObs = new IntersectionObserver(
        ([entry]) => {
          if (entry) setExplainedVisible(entry.isIntersecting);
        },
        { threshold: 0.08 }
      );
      expObs.observe(explainedStageRef.current);
    }

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      heroObs?.disconnect();
      expObs?.disconnect();
    };
  }, [heroStageRef, explainedStageRef, paused]);

  const activeSectionMode = explainedVisible
    ? "explained"
    : heroVisible
      ? "hero"
      : "idle";

  const shouldRender = !paused && activeSectionMode !== "idle" && isTabActive;

  const handleSelectHeroLayer = (layer) => {
    onHoverHeroLayer?.(layer.id);
    scrollToTarget(`#${layer.targetId}`);
  };

  return (
    <div
      ref={overlayWrapRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-20 transition-opacity duration-200 ${
        shouldRender ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <Canvas
        dpr={dpr}
        frameloop={shouldRender ? "always" : "never"}
        eventSource={rootRef}
        eventPrefix="client"
        camera={{ position: [0, 0, 8.2], fov: 38, near: 0.1, far: 40 }}
        gl={{
          alpha: true,
          antialias: tier === "desktop",
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          gl.domElement.addEventListener("webglcontextlost", (ev) => {
            ev.preventDefault();
            onWebglError?.();
          });
        }}
        style={{ background: "transparent", pointerEvents: "none" }}
      >
        <SharedStackAssembly
          tier={tier}
          theme={theme}
          overlayWrapRef={overlayWrapRef}
          heroStageRef={heroStageRef}
          heroHeadingRef={heroHeadingRef}
          explainedStageRef={explainedStageRef}
          dragStateRef={dragStateRef}
          explainedStateRef={explainedStateRef}
          activeHeroLayerId={activeHeroLayerId}
          activeExplainedIndex={activeExplainedIndex}
          onHoverHeroLayer={onHoverHeroLayer}
          onSelectHeroLayer={handleSelectHeroLayer}
          activeSectionMode={activeSectionMode}
        />
      </Canvas>
    </div>
  );
}
