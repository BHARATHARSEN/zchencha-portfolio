import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import type { ThemeId } from "./registry";
import type { MotionPreset } from "./types";

export function registerThemeEases() {
  gsap.registerPlugin(CustomEase);
  CustomEase.create("zc-cine", "M0,0 C0.16,1 0.3,1 1,1");
  CustomEase.create("zc-snap", "M0,0 C0.7,0 0.2,1 1,1");
  CustomEase.create("zc-film", "M0,0 C0.45,0.05 0.25,1 1,1");
}

const cinematic: MotionPreset = {
  lenis: { lerp: 0.08, wheelMultiplier: 1, touchMultiplier: 1.2 },
  ease: { out: "power4.out", inOut: "power4.inOut", reveal: "power4.out", spring: { stiffness: 360, damping: 32 } },
  dur: { reveal: 0.9, stagger: 0.03, hover: 0.45 },
  hero: "expand", heroPinEnd: "+=120%",
  marquee: { seconds: 28, skewMax: 8, dir: -1, style: "band" },
  aboutPinEnd: "+=160%", aboutWords: "fade",
  reels: { cardTilt: 0, cardScale: [1, 1], progress: "bar" },
  galleryPinEnd: "+=150%",
  gallery: { scatter: 1, rotateMax: 6, ease: "none", stagger: 0 },
  work: "still-follow", reveal: "mask-up",
  route: { kind: "curtain-up", out: 0.3, in: 0.3, ease: "power4.inOut" },
  cursor: { kind: "ring", ringLag: 0.45, dotLag: 0.2 },
};

export const MOTION_PRESETS: Record<ThemeId, MotionPreset> = {
  cinematic,
  editorial: cinematic,
  neon: cinematic,
  film: cinematic,
  brutalist: cinematic,
  aurora: cinematic,
};
