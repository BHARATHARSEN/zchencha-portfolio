"use client";

import { useEffect, useRef, useState } from "react";
import { LazyMotion, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { Dialog } from "@/components/ui/dialog";
import { useScroller } from "@/components/motion/provider";
import { useTheme } from "@/themes/context";
import { DEFAULT_THEME, THEMES, type Intensity } from "@/themes/registry";
import { MOTION_PRESETS } from "@/themes/presets";
import { Swatch } from "./swatch";

const features = () => import("motion/react").then(({ domMax }) => domMax);
const mobileQuery = "(max-width: 1023px)";

export function ThemeSwitcher() {
  const { theme, intensity, setTheme, setIntensity } = useTheme();
  const scroller = useScroller();
  const trigger = useRef<HTMLButtonElement>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [announcement, announce] = useState("");
  const reduced = useReducedMotion();
  const active = THEMES.find(({ id }) => id === (ready ? theme : DEFAULT_THEME))!;

  useEffect(() => {
    setReady(true);
    const query = matchMedia(mobileQuery);
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if (event.altKey && !event.ctrlKey && !event.metaKey && event.code === "KeyT"
        && !(event.target instanceof Element && event.target.closest("input, textarea, [contenteditable]"))
        && trigger.current?.checkVisibility()) {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  useEffect(() => {
    if (!open) return;
    const scrollerAtOpen = scroller.current;
    scrollerAtOpen?.stop();
    return () => { scrollerAtOpen?.start(); };
  }, [open, scroller]);

  function close() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(location.origin + location.pathname + "?theme=" + theme);
      announce("Theme link copied.");
    } catch {
      announce("Could not copy the theme link.");
    }
  }

  return (
    <>
      <button ref={trigger} className="theme-tab" type="button" aria-haspopup="dialog"
        aria-controls="theme-panel" aria-expanded={open}
        aria-label={`Change site theme, current: ${active.label}`} onClick={() => setOpen(true)}>
        <span>Theme</span><Swatch colors={active.swatches} />
      </button>
      <Dialog id="theme-panel" className="theme-dialog" open={open}
        onClose={close} aria-labelledby="theme-title"
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
        {open && (
          <LazyMotion features={features} strict>
            <m.div className="theme-panel" data-lenis-prevent
              initial={reduced ? { opacity: 0 } : mobile ? { y: "100%" } : { x: -24, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              transition={reduced ? { duration: 0.12 } : { type: "spring", ...MOTION_PRESETS[theme].ease.spring }}>
              <m.div className="theme-handle" aria-hidden="true"
                drag={mobile && !reduced ? "y" : false} dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={{ top: 0, bottom: 0.4 }}
                onDragEnd={(_, info) => { if (info.offset.y > 80) close(); }} />
              <div className="theme-panel-header">
                <h2 id="theme-title">Site theme</h2>
                <button type="button" aria-label="Close theme panel" onClick={close}>×</button>
              </div>
              <fieldset>
                <legend>Theme</legend>
                {THEMES.map(({ id, label, tagline, swatches }) => (
                  <label key={id} className="theme-option">
                    <input type="radio" name="theme" value={id} checked={theme === id}
                      autoFocus={theme === id} onChange={() => setTheme(id)}
                      onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); setTheme(id); close(); } }} />
                    <Swatch colors={swatches} />
                    <span><strong>{label}</strong><span>{tagline}</span></span>
                    <span className="theme-check" aria-hidden="true">✓</span>
                  </label>
                ))}
              </fieldset>
              <fieldset className="theme-intensity" disabled={!!reduced}>
                <legend>Motion</legend>
                {(["Full", "Calm"] as const).map((label) => {
                  const value = label.toLowerCase() as Intensity;
                  return (
                    <label key={value}>
                      <input type="radio" name="motion" value={value} checked={intensity === value}
                        onChange={() => setIntensity(value)} /> {label}
                    </label>
                  );
                })}
              </fieldset>
              {reduced && <p>Your system prefers reduced motion; animations are off.</p>}
              <button type="button" className="theme-copy" onClick={copyLink}>Copy link to this theme</button>
              <span className="sr-only" role="status">{announcement}</span>
            </m.div>
          </LazyMotion>
        )}
      </Dialog>
    </>
  );
}
