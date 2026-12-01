"use client";

import Image, { type ImageProps } from "next/image";
import { useSyncExternalStore } from "react";
import { useTheme } from "@/themes/context";
import { DEFAULT_THEME } from "@/themes/registry";
import { resolveImage, type ImageSlot } from "./theme-images";

const subscribe = () => () => {};

export function ThemeImage({ slot, alt, ...props }: Omit<ImageProps, "src"> & { slot: ImageSlot }) {
  const { theme } = useTheme();
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  return <Image {...props} alt={alt} src={resolveImage(hydrated ? theme : DEFAULT_THEME, slot)} />;
}
