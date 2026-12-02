import type { GraphicsKind } from "./types";

export const THEME_IDS = [
  "cinematic",
  "editorial",
  "neon",
  "film",
  "brutalist",
  "aurora",
] as const;
export type ThemeId = (typeof THEME_IDS)[number];
export const DEFAULT_THEME: ThemeId = "cinematic";
export type Intensity = "full" | "calm";

export const THEMES: ReadonlyArray<{
  id: ThemeId;
  label: string;
  tagline: string;
  swatches: readonly [string, string, string, string];
  colorScheme: "dark" | "light";
  graphics: GraphicsKind | null;
}> = [
  {
    id: "cinematic",
    label: "Cinematic",
    tagline: "Studio cut",
    swatches: ["#0B0B0C", "#F2EFE9", "#FF5B1F", "#FF5B1F"],
    colorScheme: "dark",
    graphics: null,
  },
  {
    id: "editorial",
    label: "Editorial",
    tagline: "Print issue",
    swatches: ["#F4F1EA", "#151413", "#9E1B32", "#1F3A5F"],
    colorScheme: "light",
    graphics: "rules",
  },
  {
    id: "neon",
    label: "Neon",
    tagline: "Night signal",
    swatches: ["#07070D", "#E8F0FF", "#00F0FF", "#FF2BD6"],
    colorScheme: "dark",
    graphics: "glitch",
  },
  {
    id: "film",
    label: "Film",
    tagline: "Warm print",
    swatches: ["#19130F", "#F3E6D3", "#E8A33D", "#C0442B"],
    colorScheme: "dark",
    graphics: "gate",
  },
  {
    id: "brutalist",
    label: "Brutalist",
    tagline: "Raw grid",
    swatches: ["#F2F2EE", "#0A0A0A", "#FFE500", "#FF3B00"],
    colorScheme: "light",
    graphics: "grid",
  },
  {
    id: "aurora",
    label: "Aurora",
    tagline: "Soft glass",
    swatches: ["#0B0D17", "#EEF1FF", "#8B7CFF", "#3FE0C5"],
    colorScheme: "dark",
    graphics: "field",
  },
];

export function isTheme(value: string | null | undefined): value is ThemeId {
  return THEME_IDS.some((id) => id === value);
}
