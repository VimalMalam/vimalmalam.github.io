"use client";

import {
  createContext,
  startTransition,
  useContext,
  useSyncExternalStore,
} from "react";
import { trackEvent } from "@/lib/analytics";

const PREF_EVENT = "vm-preferences-change";

const PreferencesContext = createContext({
  theme: "dark",
  reducedMotion: false,
  toggleTheme: () => {},
  toggleReducedMotion: () => {},
});

function subscribe(callback) {
  window.addEventListener(PREF_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(PREF_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "light" ? "light" : "dark";
  const reduced = root.dataset.reducedMotion === "true";
  return `${theme}|${reduced}`;
}

function getServerSnapshot() {
  return "dark|false";
}

export function PreferencesProvider({ children }) {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
  const [theme, reducedStr] = snapshot.split("|");
  const reducedMotion = reducedStr === "true";

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextTheme = theme === "dark" ? "light" : "dark";
    root.dataset.themeSwitching = "true";
    root.dataset.theme = nextTheme;
    try {
      localStorage.setItem("vm_theme", nextTheme);
    } catch {
      // Ignore storage failures in restricted contexts.
    }
    window.dispatchEvent(new Event(PREF_EVENT));
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        delete root.dataset.themeSwitching;
      });
    });
    trackEvent("theme_change", { theme: nextTheme });
  };

  const toggleReducedMotion = () => {
    const nextReduced = !reducedMotion;
    document.documentElement.dataset.reducedMotion = nextReduced
      ? "true"
      : "false";
    try {
      localStorage.setItem("vm_reduced_motion", String(nextReduced));
    } catch {
      // Ignore storage failures in restricted contexts.
    }
    startTransition(() => {
      window.dispatchEvent(new Event(PREF_EVENT));
    });
  };

  return (
    <PreferencesContext.Provider
      value={{ theme, reducedMotion, toggleTheme, toggleReducedMotion }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return useContext(PreferencesContext);
}
