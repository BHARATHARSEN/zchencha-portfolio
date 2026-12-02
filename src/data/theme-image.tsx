"use client";

import Image, { type ImageProps } from "next/image";
import { useTheme } from "@/themes/context";
import type { ImageSlot } from "./theme-images";

export function ThemeImage({
  slot,
  src,
  alt,
  ...props
}: ImageProps & { slot: ImageSlot }) {
  const { theme, images } = useTheme();
  return <Image {...props} alt={alt} src={images[theme]?.[slot] ?? src} />;
}
