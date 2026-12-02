import type { CSSProperties } from "react";

export function Swatch({ colors }: { colors: readonly string[] }) {
  return (
    <span
      className="theme-swatch"
      aria-hidden="true"
      style={
        Object.fromEntries(
          colors.map((color, index) => [`--swatch-${index}`, color]),
        ) as CSSProperties
      }
    >
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}
