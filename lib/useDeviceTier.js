"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { usePreferences } from "@/components/providers/PreferencesProvider";

function subscribeViewport(callback) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

let cachedWidth = 1280;
let cachedWebgl = null;

function checkWebgl() {
  if (cachedWebgl !== null) return cachedWebgl;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false });
    cachedWebgl = Boolean(gl);
  } catch {
    cachedWebgl = false;
  }
  return cachedWebgl;
}

function getViewportSnapshot() {
  const width = window.innerWidth;
  if (width !== cachedWidth) {
    cachedWidth = width;
  }
  const lowPower =
    (typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 2) ||
    (typeof navigator.deviceMemory === "number" &&
      navigator.deviceMemory <= 2) ||
    Boolean(navigator.connection?.saveData);
  const webgl = checkWebgl();
  return `${width < 768 ? "mobile" : "desktop"}|${lowPower ? "low" : "ok"}|${
    webgl ? "gl" : "nogl"
  }`;
}

function getServerSnapshot() {
  return "static|ok|nogl";
}

/**
 * Determines rendering tier ("desktop" | "mobile" | "static") and delays 3D
 * mounting until after first paint so server-rendered text displays first.
 */
export function useDeviceTier() {
  const { reducedMotion } = usePreferences();
  const [afterPaint, setAfterPaint] = useState(false);

  const snapshot = useSyncExternalStore(
    subscribeViewport,
    getViewportSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      setAfterPaint(true);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  if (!afterPaint) {
    return {
      tier: "static",
      hardwareTier: "static",
      afterPaint,
      isMobile: false,
      dpr: [1, 1],
      hardwareDpr: [1, 1],
      webglSupported: false,
    };
  }

  const [device, power, gl] = snapshot.split("|");
  const webglSupported = gl === "gl";

  if (!webglSupported || power === "low") {
    return {
      tier: "static",
      hardwareTier: "static",
      afterPaint,
      isMobile: device === "mobile",
      dpr: [1, 1],
      hardwareDpr: [1, 1],
      webglSupported,
    };
  }

  const hardwareTier = device === "mobile" ? "mobile" : "desktop";
  const hardwareDpr = device === "mobile" ? [1, 1.25] : [1, 2];

  if (reducedMotion) {
    return {
      tier: "static",
      hardwareTier,
      afterPaint,
      isMobile: device === "mobile",
      dpr: [1, 1],
      hardwareDpr,
      webglSupported,
    };
  }

  return {
    tier: hardwareTier,
    hardwareTier,
    afterPaint,
    isMobile: device === "mobile",
    dpr: hardwareDpr,
    hardwareDpr,
    webglSupported: true,
  };
}
