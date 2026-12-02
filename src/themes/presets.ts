import gsap from "gsap";
import type { ThemeId } from "./registry";
import type { MotionPreset } from "./types";

import { CustomEase } from "gsap/CustomEase";
import { cinematic } from "./cinematic";

export function registerThemeEases() {
  gsap.registerPlugin(CustomEase);
  CustomEase.create("zc-cine", "M0,0 C0.16,1 0.3,1 1,1");
  CustomEase.create("zc-snap", "M0,0 C0.7,0 0.2,1 1,1");
  CustomEase.create("zc-film", "M0,0 C0.45,0.05 0.25,1 1,1");
}

export const MOTION_PRESETS: Record<ThemeId, MotionPreset> = {
  cinematic,
  editorial: {
    ...cinematic,
    lenis: { ...cinematic.lenis, lerp: 0.1 },
    ease: {
      ...cinematic.ease,
      out: "zc-cine",
      reveal: "power3.out",
      spring: { stiffness: 310, damping: 34 },
    },
    dur: { reveal: 0.8, stagger: 0.04, hover: 0.5 },
    hero: "split-gate",
    marquee: { seconds: 40, skewMax: 0, dir: -1, style: "rule" },
    aboutWords: "ink",
    reels: { cardTilt: 0, cardScale: [0.96, 1], progress: "counter" },
    gallery: {
      scatter: 0.6,
      rotateMax: 2,
      ease: "power3.inOut",
      stagger: 0.05,
    },
    work: "clip-reveal",
    reveal: "fade-up",
    route: { kind: "column-wipe", out: 0.32, in: 0.32, ease: "power3.inOut" },
    cursor: { kind: "serif-dot", ringLag: 0.15, dotLag: 0.15 },
  },
  neon: {
    ...cinematic,
    lenis: { ...cinematic.lenis, lerp: 0.12, wheelMultiplier: 1.1 },
    ease: {
      ...cinematic.ease,
      out: "zc-snap",
      reveal: "steps(12)",
      spring: { stiffness: 510, damping: 34 },
    },
    dur: { reveal: 0.5, stagger: 0.02, hover: 0.35 },
    hero: "glitch-in",
    marquee: { seconds: 18, skewMax: 6, dir: 1, style: "ticker" },
    aboutWords: "scramble",
    reels: { cardTilt: 4, cardScale: [0.92, 1], progress: "segments" },
    gallery: { scatter: 1.2, rotateMax: 8, ease: "expo.inOut", stagger: 0.03 },
    work: "rgb-split",
    reveal: "scan",
    route: { kind: "scanline", out: 0.28, in: 0.22, ease: "zc-snap" },
    cursor: { kind: "crosshair", ringLag: 0.08, dotLag: 0.08 },
  },
  film: {
    ...cinematic,
    lenis: { ...cinematic.lenis, lerp: 0.07 },
    ease: {
      ...cinematic.ease,
      out: "zc-film",
      reveal: "zc-film",
      spring: { stiffness: 240, damping: 29 },
    },
    dur: { reveal: 1, stagger: 0.08, hover: 0.12 },
    hero: "film-gate",
    heroPinEnd: "+=130%",
    marquee: { seconds: 34, skewMax: 3, dir: -1, style: "sprocket" },
    aboutWords: "blur-in",
    reels: { cardTilt: 0, cardScale: [0.94, 1], progress: "frames" },
    gallery: { scatter: 0.8, rotateMax: 5, ease: "zc-film", stagger: 0.06 },
    work: "frame-cut",
    reveal: "develop",
    route: { kind: "film-burn", out: 0.36, in: 0.3, ease: "power2.in" },
    cursor: { kind: "film-dot", ringLag: 0.5, dotLag: 0.2 },
  },
  brutalist: {
    ...cinematic,
    lenis: { ...cinematic.lenis, lerp: 0.14, wheelMultiplier: 1.2 },
    ease: {
      ...cinematic.ease,
      out: "expo.out",
      reveal: "steps(1)",
      spring: { stiffness: 620, damping: 48 },
    },
    dur: { reveal: 0.08, stagger: 0.06, hover: 0.08 },
    hero: "slab-drop",
    heroPinEnd: "+=110%",
    marquee: { seconds: 16, skewMax: 0, dir: 1, style: "slab" },
    aboutWords: "highlight",
    reels: { cardTilt: 0, cardScale: [1, 1], progress: "counter" },
    gallery: { scatter: 1, rotateMax: 0, ease: "power4.inOut", stagger: 0 },
    work: "invert-row",
    reveal: "hard-cut",
    route: { kind: "hard-cut", out: 0.18, in: 0.06, ease: "steps(1)" },
    cursor: { kind: "square", ringLag: 0, dotLag: 0 },
  },
  aurora: {
    ...cinematic,
    lenis: { ...cinematic.lenis, lerp: 0.06, wheelMultiplier: 0.9 },
    ease: {
      ...cinematic.ease,
      out: "zc-cine",
      reveal: "zc-cine",
      spring: { stiffness: 500, damping: 30 },
    },
    dur: { reveal: 0.9, stagger: 0.08, hover: 0.4 },
    hero: "bloom",
    marquee: { seconds: 32, skewMax: 4, dir: -1, style: "ribbon" },
    aboutWords: "mask-up",
    reels: { cardTilt: 0, cardScale: [0.9, 1], progress: "bar" },
    gallery: {
      scatter: 0.7,
      rotateMax: 3,
      ease: "power3.inOut",
      stagger: 0.05,
    },
    work: "glass-lift",
    reveal: "blur-up",
    route: { kind: "blur-dissolve", out: 0.26, in: 0.3, ease: "zc-cine" },
    cursor: { kind: "blob", ringLag: 0.6, dotLag: 0.2 },
  },
};
