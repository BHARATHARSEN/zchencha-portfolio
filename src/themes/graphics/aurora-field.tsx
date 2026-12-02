"use client";

import { useEffect, useRef } from "react";
import { watchGraphic } from "./ticker";

export default function AuroraField({ calm }: { calm: boolean }) {
  const field = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const hero = document.getElementById("home");
    const layer = field.current;
    if (!layer || !hero) return;
    const orbs = Array.from(layer.children) as HTMLElement[];
    return watchGraphic(hero, calm, (time) => {
      orbs.forEach((orb, index) => {
        const phase = (time * Math.PI * 2) / (14 + index * 5);
        orb.style.transform = `translate(${Math.sin(phase + index) * 40}px, ${Math.sin(phase * 0.8) * 40}px)`;
      });
    });
  }, [calm]);
  return (
    <div className="theme-graphics aurora-field" ref={field} aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  );
}
