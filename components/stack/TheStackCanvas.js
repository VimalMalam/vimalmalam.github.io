"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { StackAssembly } from "@/components/stack/StackAssembly";
import { StackStaticPreview } from "@/components/stack/StackStaticPreview";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

export default function TheStackCanvas({
  tier,
  dpr,
  headingRef,
  containerRef,
  onActiveLayerChange,
}) {
  const { theme } = usePreferences();
  const { scrollToTarget } = useSmoothScroll();
  const [hoveredLayer, setHoveredLayer] = useState(null);
  const [contextLost, setContextLost] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isTabActive, setIsTabActive] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const wrapRef = useRef(null);

  const dragStateRef = useRef({
    dragging: false,
    moved: false,
    startX: 0,
    startY: 0,
    rotX: 0,
    rotY: 0,
    targetRestY: 0,
  });

  useEffect(() => {
    const onVisibility = () => {
      setIsTabActive(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);

    const el = containerRef?.current;
    let observer = null;
    if (el && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) setIsVisible(entry.isIntersecting);
        },
        { threshold: 0.05 }
      );
      observer.observe(el);
    }

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
    };
  }, [containerRef]);

  const handleHoverLayer = (layerId) => {
    setHoveredLayer(layerId);
    onActiveLayerChange?.(layerId);
  };

  const handleSelectLayer = (layer) => {
    onActiveLayerChange?.(layer.id);
    scrollToTarget(`#${layer.targetId}`);
  };

  const handlePointerDown = (e) => {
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

  if (contextLost) {
    return (
      <div className="mt-8 lg:ml-auto lg:max-w-lg">
        <StackStaticPreview />
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className={`h-full w-full touch-pan-y select-none ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
      aria-label="Interactive 3D visualization of The Stack. Drag to rotate or click a layer to inspect."
    >
      <Canvas
        dpr={dpr}
        frameloop={isVisible && isTabActive ? "always" : "never"}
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
            setContextLost(true);
          });
        }}
        style={{ background: "transparent" }}
      >
        <StackAssembly
          tier={tier}
          theme={theme}
          headingRef={headingRef}
          containerRef={wrapRef}
          hoveredLayer={hoveredLayer}
          onHoverLayer={handleHoverLayer}
          onSelectLayer={handleSelectLayer}
          dragStateRef={dragStateRef}
        />
      </Canvas>
    </div>
  );
}
