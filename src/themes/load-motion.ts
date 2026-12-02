import { cinematic } from "./cinematic";
import type { ThemeId } from "./registry";

let alternate:
  typeof import("@/components/motion/variants/alternate") | undefined;
let pending: Promise<unknown> | undefined;

export function loadThemeMotion() {
  return (pending ??= import("@/components/motion/variants/alternate")
    .then((module) => {
      alternate = module;
    })
    .catch((error) => {
      pending = undefined;
      throw error;
    }));
}

export function getAlternateMotion() {
  return alternate;
}

export function getPreset(theme: ThemeId) {
  return alternate?.MOTION_PRESETS[theme] ?? cinematic;
}
