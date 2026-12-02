"use client";

import {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { ThemeImageSources } from "@/data/theme-images";
import { loadThemeMotion } from "./load-motion";
import { flushSync } from "react-dom";
import {
  DEFAULT_THEME,
  isTheme,
  type Intensity,
  type ThemeId,
} from "./registry";

type SwitchScroll = {
  current: (() => Promise<() => void>) | null;
};

type ThemeState = {
  switchScroll: SwitchScroll;
  images: ThemeImageSources;
  theme: ThemeId;
  intensity: Intensity;
  themeVersion: number;
  setTheme: (theme: ThemeId) => void;
  setIntensity: (intensity: Intensity) => void;
};

const ThemeContext = createContext<ThemeState | null>(null);

function readTheme() {
  const value =
    typeof document === "undefined"
      ? undefined
      : document.documentElement.dataset.theme;
  return isTheme(value) ? value : DEFAULT_THEME;
}

function readIntensity(): Intensity {
  return typeof document !== "undefined" &&
    document.documentElement.dataset.intensity === "calm"
    ? "calm"
    : "full";
}

function persist(
  key: "theme" | "intensity",
  param: "theme" | "motion",
  value: string,
) {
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

export function ThemeProvider({
  children,
  images,
}: {
  children: React.ReactNode;
  images: ThemeImageSources;
}) {
  const switchScroll = useRef<SwitchScroll["current"]>(null);
  const request = useRef(0);
  const fade = useRef<HTMLDivElement>(null);
  const animation = useRef<Animation | undefined>(undefined);
  const [storedTheme, updateTheme] = useState(readTheme);
  const [storedIntensity, updateIntensity] = useState(readIntensity);
  const [hydrated, setHydrated] = useState(false);
  const theme = hydrated ? storedTheme : DEFAULT_THEME;
  const intensity = hydrated ? storedIntensity : "full";
  const restoreScroll = useRef<(() => void) | undefined>(undefined);
  const [themeVersion, updateVersion] = useState(0);

  useLayoutEffect(() => {
    const initial = readTheme();
    function sync() {
      updateTheme(readTheme());
      updateIntensity(readIntensity());
      setHydrated(true);
    }
    if (
      initial === DEFAULT_THEME ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      sync();
    else void loadThemeMotion().then(sync, sync);
  }, []);

  async function setTheme(value: ThemeId) {
    const sequence = ++request.current;
    const oldTheme = readTheme();
    const overlay = fade.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    animation.current?.cancel();
    if (overlay && !reduce && value !== oldTheme) {
      overlay.style.background = getComputedStyle(
        document.documentElement,
      ).getPropertyValue("--curtain-bg");
      const entering = overlay.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 110,
        fill: "forwards",
      });
      animation.current = entering;
      await entering.finished.catch(() => {});
      if (sequence !== request.current) return;
    }
    if (value === oldTheme && value === theme) return;
    if (!restoreScroll.current && switchScroll.current) {
      const restore = await switchScroll.current();
      if (sequence !== request.current) {
        restore();
        return;
      }
      restoreScroll.current = restore;
    }
    persist("theme", "theme", value);
    // Resolve styles before asking the FontFaceSet for fonts used by this theme.
    document.body.getBoundingClientRect();
    if (!reduce) {
      let deadline: ReturnType<typeof setTimeout> | undefined;
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => {
          deadline = setTimeout(resolve, 800);
        }),
      ]);
      clearTimeout(deadline);
      if (value !== DEFAULT_THEME) await loadThemeMotion().catch(() => {});
    }
    if (sequence !== request.current) return;
    flushSync(() => {
      updateTheme(value);
      updateVersion((version) => version + 1);
    });
    restoreScroll.current?.();
    restoreScroll.current = undefined;
    if (overlay && !reduce) {
      animation.current?.cancel();
      animation.current = overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 110,
      });
    }
  }

  async function setIntensity(value: Intensity) {
    if (value === intensity) return;
    const restore = await switchScroll.current?.();
    persist("intensity", "motion", value);
    flushSync(() => updateIntensity(value));
    restore?.();
  }

  return (
    <ThemeContext.Provider
      value={{
        switchScroll,
        images,
        theme,
        intensity,
        themeVersion,
        setTheme,
        setIntensity,
      }}
    >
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
