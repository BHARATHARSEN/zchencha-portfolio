"use client";

import { useLayoutEffect, useRef } from "react";
import { LazyMotion, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useTheme } from "@/themes/context";
import { THEMES, type Intensity } from "@/themes/registry";
import { getPreset } from "@/themes/load-motion";
import { Swatch } from "./swatch";
import { useState } from "react";

const features = () => import("motion/react").then(({ domMax }) => domMax);

export default function ThemePanel({ close }: { close: () => void }) {
  const { theme, intensity, setTheme, setIntensity } = useTheme();
  const reduced = useReducedMotion();
  const [announcement, announce] = useState("");
  const mobile = matchMedia("(max-width: 1023px)").matches;
  const initialTheme = useRef(theme);
  const firstChoice = useRef<HTMLInputElement>(null);

  useLayoutEffect(() => {
    firstChoice.current?.focus({ preventScroll: true });
  }, []);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(
        location.origin + location.pathname + "?theme=" + theme,
      );
      announce("Theme link copied.");
    } catch {
      announce("Could not copy the theme link.");
    }
  }

  return (
    <LazyMotion features={features} strict>
      <m.div
        className="theme-panel"
        data-lenis-prevent
        initial={
          reduced
            ? { opacity: 0 }
            : mobile
              ? { y: "100%" }
              : { x: -24, opacity: 0 }
        }
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={
          reduced
            ? { duration: 0.12 }
            : { type: "spring", ...getPreset(theme).ease.spring }
        }
      >
        <m.div
          className="theme-handle"
          aria-hidden="true"
          drag={mobile && !reduced ? "y" : false}
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0, bottom: 0.4 }}
          onDragEnd={(_, info) => {
            if (info.offset.y > 80) close();
          }}
        />
        <div className="theme-panel-header">
          <h2 id="theme-title">Site theme</h2>
          <button type="button" aria-label="Close theme panel" onClick={close}>
            ×
          </button>
        </div>
        <fieldset>
          <legend>Theme</legend>
          {THEMES.map(({ id, label, tagline, swatches }) => (
            <label key={id} className="theme-option">
              <input
                type="radio"
                name="theme"
                value={id}
                checked={theme === id}
                ref={initialTheme.current === id ? firstChoice : undefined}
                onChange={() => setTheme(id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    setTheme(id);
                    close();
                  }
                }}
              />
              <Swatch colors={swatches} />
              <span>
                <strong>{label}</strong>
                <span>{tagline}</span>
              </span>
              <span className="theme-check" aria-hidden="true">
                ✓
              </span>
            </label>
          ))}
        </fieldset>
        <fieldset className="theme-intensity" disabled={!!reduced}>
          <legend>Motion</legend>
          {(["Full", "Calm"] as const).map((label) => {
            const value = label.toLowerCase() as Intensity;
            return (
              <label key={value}>
                <input
                  type="radio"
                  name="motion"
                  value={value}
                  checked={intensity === value}
                  onChange={() => setIntensity(value)}
                />{" "}
                {label}
              </label>
            );
          })}
        </fieldset>
        {reduced && (
          <p>Your system prefers reduced motion; animations are off.</p>
        )}
        <button type="button" className="theme-copy" onClick={copyLink}>
          Copy link to this theme
        </button>
        <span className="sr-only" role="status">
          {announcement}
        </span>
      </m.div>
    </LazyMotion>
  );
}
