"use client";

import { createContext, useContext, useLayoutEffect, useState } from "react";
import { DEFAULT_THEME, isTheme, type Intensity, type ThemeId } from "./registry";

type ThemeState = {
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
  const [theme, updateTheme] = useState(readTheme);
  const [intensity, updateIntensity] = useState(readIntensity);
  const [themeVersion, updateVersion] = useState(0);

  useLayoutEffect(() => {
    updateTheme(readTheme());
    updateIntensity(readIntensity());
  }, []);

  function setTheme(value: ThemeId) {
    if (value === readTheme()) return;
    persist("theme", "theme", value);
    updateTheme(value);
    updateVersion((version) => version + 1);
  }

  function setIntensity(value: Intensity) {
    persist("intensity", "motion", value);
    updateIntensity(value);
  }

  return (
    <ThemeContext.Provider value={{ theme, intensity, themeVersion, setTheme, setIntensity }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme requires ThemeProvider");
  return context;
}
