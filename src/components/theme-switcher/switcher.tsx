"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Dialog } from "@/components/ui/dialog";
import { useScroller } from "@/components/motion/provider";
import { useTheme } from "@/themes/context";
import { DEFAULT_THEME, THEMES } from "@/themes/registry";
import { Swatch } from "./swatch";

const ThemePanel = dynamic(() => import("./panel"), { ssr: false });

export function ThemeSwitcher() {
  const { theme } = useTheme();
  const scroller = useScroller();
  const trigger = useRef<HTMLButtonElement>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const active = THEMES.find(({ id }) => id === (ready ? theme : DEFAULT_THEME))!;

  useEffect(() => {
    setReady(true);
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
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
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
        {open && <ThemePanel close={close} />}

      </Dialog>
    </>
  );
}
