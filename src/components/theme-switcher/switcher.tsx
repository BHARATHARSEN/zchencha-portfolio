"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Dialog } from "@/components/ui/dialog";
import { useScroller } from "@/components/motion/provider";
import { useTheme } from "@/themes/context";

const ThemePanel = dynamic(() => import("./panel"), { ssr: false });

export function ThemeSwitcher() {
  const { theme } = useTheme();
  const scroller = useScroller();
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const label = theme[0].toUpperCase() + theme.slice(1);

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if (
        event.altKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        (event.code === "KeyT" || event.key.toLowerCase() === "t") &&
        !(
          event.target instanceof Element &&
          event.target.closest("input, textarea, [contenteditable]")
        ) &&
        trigger.current &&
        getComputedStyle(trigger.current).visibility === "visible"
      ) {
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
    return () => {
      scrollerAtOpen?.start();
    };
  }, [open, scroller]);

  function close() {
    setOpen(false);
  }

  return (
    <>
      <button
        ref={trigger}
        className="theme-tab"
        type="button"
        aria-haspopup="dialog"
        aria-controls="theme-panel"
        aria-expanded={open}
        aria-label={`Change site theme, current: ${label}`}
        onClick={() => setOpen(true)}
      >
        <span>Theme</span>
        <span className="theme-swatch" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      </button>
      <Dialog
        id="theme-panel"
        className="theme-dialog"
        open={open}
        onClose={() => trigger.current?.focus({ preventScroll: true })}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        aria-labelledby="theme-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        {open && <ThemePanel close={close} />}
      </Dialog>
    </>
  );
}
