"use client";

import dynamic from "next/dynamic";
import { useTheme } from "../context";

const NeonGlitch = dynamic(() => import("./neon-glitch"), {
  ssr: false,
  loading: () => null,
});
const FilmGate = dynamic(() => import("./film-gate"), {
  ssr: false,
  loading: () => null,
});
const AuroraField = dynamic(() => import("./aurora-field"), {
  ssr: false,
  loading: () => null,
});

export function ThemeGraphics() {
  const { theme, intensity } = useTheme();
  if (theme === "neon") return <NeonGlitch calm={intensity === "calm"} />;
  if (theme === "film") return <FilmGate calm={intensity === "calm"} />;
  if (theme === "aurora") return <AuroraField calm={intensity === "calm"} />;
  return null;
}
