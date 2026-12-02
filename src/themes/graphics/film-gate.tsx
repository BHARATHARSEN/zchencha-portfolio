"use client";

import { useEffect } from "react";
import { watchGraphic } from "./ticker";

export default function FilmGate({ calm }: { calm: boolean }) {
  useEffect(() => {
    const hero = document.getElementById("home");
    const grain = document.querySelector<HTMLElement>(".grain-overlay");
    const title = hero?.querySelector<HTMLElement>(".hero-title");
    if (!hero || !grain || !title) return;
    const stop = watchGraphic(hero, calm, (seconds) => {
      const phase = Math.floor(seconds * 10) % 6;
      title.style.translate = `0 ${Math.sin((seconds * Math.PI) / 1.2) * 2}px`;
      grain.style.transform = `translate(${phase * 3 - 9}px, ${phase * -2 + 6}px)`;
    });
    return () => {
      stop();
      grain.style.removeProperty("transform");
      title.style.removeProperty("translate");
    };
  }, [calm]);

  return <div className="theme-graphics film-vignette" aria-hidden="true" />;
}
