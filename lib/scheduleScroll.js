import { ScrollTrigger } from "gsap/ScrollTrigger";

let refreshTimer = null;

/**
 * Coalesces multiple section mount/resize ScrollTrigger.refresh() calls into
 * one batched layout measurement instead of running N full-document reflows.
 */
export function scheduleScrollTriggerRefresh(delayMs = 60) {
  if (typeof window === "undefined") return;
  if (refreshTimer !== null) {
    window.clearTimeout(refreshTimer);
  }
  refreshTimer = window.setTimeout(() => {
    refreshTimer = null;
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  }, delayMs);
}

/**
 * Defers non-critical below-the-fold ScrollTrigger setup until after initial
 * hero hydration completes so hydration + GSAP never merge into one long task.
 */
export function scheduleIdleSetup(fn, fallbackDelayMs = 80) {
  if (typeof window === "undefined") return () => {};
  let cancelled = false;
  let id = null;

  const run = () => {
    if (!cancelled) fn();
  };

  if (typeof window.requestIdleCallback === "function") {
    const idleId = window.requestIdleCallback(run, {
      timeout: fallbackDelayMs + 140,
    });
    return () => {
      cancelled = true;
      window.cancelIdleCallback(idleId);
    };
  }

  id = window.setTimeout(run, fallbackDelayMs);
  return () => {
    cancelled = true;
    window.clearTimeout(id);
  };
}
