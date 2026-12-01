"use client";

import { createContext, useContext, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { DEFAULT_THEME, isTheme, type Intensity, type ThemeId } from "./registry";

type SwitchScroll = {
  current: (() => () => void) | null;
};

type ThemeState = {
  switchScroll: SwitchScroll;
  theme: ThemeId;
  intensity: Intensity;
  themeVersion: number;
  setTheme: (theme: ThemeId) => void;
  setIntensity: (intensity: Intensity) => void;
};

const ThemeContext = createContext<ThemeState | null>(null);

function readTheme() {
  const value = typeof document === "undefined" ? undefined : document.documentElement.dataset.theme;
  return isTheme(value) ? value : DEFAULT_THEME;
}

function readIntensity(): Intensity {
  return typeof document !== "undefined" && document.documentElement.dataset.intensity === "calm"
    ? "calm"
    : "full";
}

function persist(key: "theme" | "intensity", param: "theme" | "motion", value: string) {
  document.documentElement.dataset[key] = value;
  try {
    localStorage.setItem("zc-" + key, value);
  } catch {}
  const url = new URL(location.href);
  if (url.searchParams.has(param)) {
    url.searchParams.set(param, value);
    history.replaceState(history.state, "", url);
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const switchScroll = useRef<SwitchScroll["current"]>(null);
  const request = useRef(0);
  const fade = useRef<HTMLDivElement>(null);
  const animation = useRef<Animation | undefined>(undefined);
  const [theme, updateTheme] = useState(readTheme);
  const [intensity, updateIntensity] = useState(readIntensity);
  const [themeVersion, updateVersion] = useState(0);

  useLayoutEffect(() => {
    updateTheme(readTheme());
    updateIntensity(readIntensity());
  }, []);

  async function setTheme(value: ThemeId) {
    const sequence = ++request.current;
    const oldTheme = readTheme();
    const overlay = fade.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    animation.current?.cancel();
    if (overlay && !reduce && value !== oldTheme) {
      overlay.style.background = getComputedStyle(document.documentElement).getPropertyValue("--curtain-bg");
      const entering = overlay.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 110, fill: "forwards" });
      animation.current = entering;
      await entering.finished.catch(() => {});
      if (sequence !== request.current) return;
    }
    if (value === oldTheme) return;
    const restore = switchScroll.current?.();
    persist("theme", "theme", value);
    // Resolve styles before asking the FontFaceSet for fonts used by this theme.
    getComputedStyle(document.body).fontFamily;
    if (!reduce) {
      let deadline: ReturnType<typeof setTimeout> | undefined;
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => { deadline = setTimeout(resolve, 800); }),
      ]);
      clearTimeout(deadline);
    }
    if (sequence !== request.current) {
      restore?.();
      return;
    }
    flushSync(() => {
      updateTheme(value);
      updateVersion((version) => version + 1);
    });
    restore?.();
    if (overlay && !reduce) {
      animation.current?.cancel();
      animation.current = overlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 110 });
    }
  }

  function setIntensity(value: Intensity) {
    persist("intensity", "motion", value);
    updateIntensity(value);
  }

  return (
    <ThemeContext.Provider value={{ switchScroll, theme, intensity, themeVersion, setTheme, setIntensity }}>
      {children}
      <div ref={fade} className="theme-fade" aria-hidden="true" />
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme requires ThemeProvider");
  return context;
}
