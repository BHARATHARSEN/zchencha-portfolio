"use client";

import { useEffect, useRef } from "react";
import { watchGraphic } from "./ticker";

export default function FilmGate({ calm }: { calm: boolean }) {
  const grain = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const hero = document.getElementById("home");
    const title = hero?.querySelector<HTMLElement>(".hero-title");
    const texture = grain.current;
    if (!hero || !texture || !title) return;
    let lastPhase = -1;
    const stop = watchGraphic(hero, calm, (seconds) => {
      const phase = Math.floor(seconds * 10) % 6;
      title.style.translate = `0 ${Math.sin((seconds * Math.PI) / 1.2) * 2}px`;
      if (phase !== lastPhase) {
        texture.style.transform = `translate3d(${phase * 3 - 9}px, ${phase * -2 + 6}px, 0)`;
        lastPhase = phase;
      }
    });
    return () => {
      stop();
      texture.style.removeProperty("transform");
      title.style.removeProperty("translate");
    };
  }, [calm]);

  return (
    <div className="theme-graphics film-vignette" aria-hidden="true">
      <span className="film-grain" ref={grain} />
    </div>
  );
}
