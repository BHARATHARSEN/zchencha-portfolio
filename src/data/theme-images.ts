import { THEME_IDS, type ThemeId } from "@/themes/registry";
import { site } from "./site";
import generated from "./theme-images.generated.json";

export const IMAGE_SLOTS = [
  "hero",
  "about",
  "gallery-1",
  "gallery-2",
  "gallery-3",
  "gallery-4",
  "og",
] as const;
export type ImageSlot = (typeof IMAGE_SLOTS)[number];

const prefixes = ["CIN", "EDI", "NEO", "FLM", "BRU", "AUR"];
const suffixes = ["HERO", "ABOUT", "G1", "G2", "G3", "G4", "OG"];

export const THEME_IMAGE_IDS = Object.fromEntries(
  THEME_IDS.map((id, themeIndex) => [
    id,
    Object.fromEntries(
      IMAGE_SLOTS.map((slot, slotIndex) => [
        slot,
        `${prefixes[themeIndex]}-${suffixes[slotIndex]}`,
      ]),
    ),
  ]),
) as Record<ThemeId, Record<ImageSlot, string>>;

const fallbacks: Record<ImageSlot, string> = {
  hero: site.images.hero,
  about: site.images.about,
  "gallery-1": site.images.gallery[0].src,
  "gallery-2": site.images.gallery[1].src,
  "gallery-3": site.images.gallery[2].src,
  "gallery-4": site.images.gallery[3].src,
  og: "/og.jpg",
};

export function resolveImage(theme: ThemeId, slot: ImageSlot) {
  return (
    (generated as Record<string, string>)[THEME_IMAGE_IDS[theme][slot]] ??
    fallbacks[slot]
  );
}

export type ThemeImageSources = Partial<
  Record<ThemeId, Partial<Record<ImageSlot, string>>>
>;

export const themeImageSources: ThemeImageSources = {};
for (const theme of THEME_IDS) {
  for (const slot of IMAGE_SLOTS) {
    const url = (generated as Record<string, string>)[
      THEME_IMAGE_IDS[theme][slot]
    ];
    if (url) (themeImageSources[theme] ??= {})[slot] = url;
  }
}
