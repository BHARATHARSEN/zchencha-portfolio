"use client";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "../ui/arrow";
import { SocialLinks } from "../ui/socials";
import { useScroller } from "../motion/provider";
import { MotionNav, MotionButton } from "../ui/motion-button";
import { SlideLabel } from "../ui/slide-label";
import { navLinks } from "@/data/site";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scroller = useScroller();
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const element = header.current;
    const siblings = Array.from(element?.parentElement?.children ?? []).filter(
      (node): node is HTMLElement =>
        node instanceof HTMLElement && node.matches("main, footer"),
    );
    for (const node of siblings) node.inert = true;
    const desktop = window.matchMedia("(min-width:1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    const lenis = scroller.current;
    lenis?.stop();
    document.body.classList.add("menu-open");
    document.documentElement.classList.add("menu-open");
    const first = element?.querySelector<HTMLElement>(".mobile-menu a");
    first?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
      if (event.key === "Tab") {
        const focusable = [
          ...(element?.querySelectorAll<HTMLElement>(
            ".mobile-menu a, .mobile-menu button",
          ) ?? []),
        ];
        if (document.activeElement === element?.querySelector(".menu-toggle")) {
          event.preventDefault();
          (event.shiftKey ? focusable.at(-1) : focusable[0])?.focus();
        } else if (event.shiftKey && document.activeElement === focusable[0]) {
          event.preventDefault();
          focusable.at(-1)?.focus();
        }
        if (!event.shiftKey && document.activeElement === focusable.at(-1)) {
          event.preventDefault();
          focusable[0]?.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      for (const node of siblings) node.inert = false;
      desktop.removeEventListener("change", closeOnDesktop);
      lenis?.start();
      document.body.classList.remove("menu-open");
      document.documentElement.classList.remove("menu-open");
      document.removeEventListener("keydown", handleKey);
      element
        ?.querySelector<HTMLButtonElement>(".menu-toggle")
        ?.focus({ preventScroll: true });
    };
  }, [menuOpen, scroller]);
  const closeForLink = () => {
    scroller.current?.start();
    document.body.classList.remove("menu-open");
    document.documentElement.classList.remove("menu-open");
    setMenuOpen(false);
  };

  return (
    <header className="topbar" ref={header}>
      <div className="wrap nav-inner">
        <a className="wordmark" href="#home" aria-label="zc. — zchencha home">
          zc<span>.</span>
        </a>
        <nav aria-label="Main navigation">
          {navLinks.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a className="nav-contact magnetic" data-magnetic href="#contact">
          <SlideLabel>Let’s talk</SlideLabel> <Arrow diagonal />
        </a>
        <MotionButton
          variant="plain"
          className="menu-toggle"
          type="button"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </MotionButton>
      </div>
      <div
        className={`mobile-menu${menuOpen ? " is-open" : ""}`}
        id="mobile-menu"
        data-lenis-prevent
        inert={!menuOpen}
        aria-hidden={!menuOpen}
      >
        <MotionNav open={menuOpen}>
          {navLinks.map(([label, href]) => (
            <a
              key={label}
              href={href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={closeForLink}
            >
              {label}
            </a>
          ))}
        </MotionNav>
        <a
          className="button button-orange"
          href="#contact"
          tabIndex={menuOpen ? 0 : -1}
          onClick={closeForLink}
        >
          Let’s talk <Arrow diagonal />
        </a>
        <SocialLinks />
      </div>
    </header>
  );
}
