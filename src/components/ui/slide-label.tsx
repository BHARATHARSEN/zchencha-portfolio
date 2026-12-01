import type { ReactNode } from "react";

/** Shared-grid label swap adapted from Kokonut UI's Slide Text Button (MIT). */
export function SlideLabel({ children }: { children: ReactNode }) {
  return (
    <span className="slide-label">
      <span className="slide-label-track">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </span>
  );
}
