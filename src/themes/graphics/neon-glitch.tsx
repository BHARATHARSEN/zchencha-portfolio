"use client";

import { useEffect, useRef } from "react";
import { watchGraphic } from "./ticker";

const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/_";
const cell = 32;
const glyph = (index: number) => characters[index % characters.length];

export default function NeonGlitch({ calm }: { calm: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = document.getElementById("home");
    const context = canvas?.getContext("2d");
    if (!canvas || !context || !hero) return;

    let columns = 0;
    let rows = 0;
    let tick = -1;
    let letters = new Uint8Array();
    const paint = () => {
      context.clearRect(0, 0, columns * cell, rows * cell);
      for (const [index, char] of letters.entries()) {
        context.globalAlpha = char % 7 === 0 ? 1 : 0.3;
        context.fillText(
          glyph(char),
          (index % columns) * cell + 8,
          Math.floor(index / columns) * cell + 18,
        );
      }
    };
    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      columns = Math.ceil(width / cell);
      rows = Math.ceil(height / cell);
      letters = Uint8Array.from(
        { length: columns * rows },
        (_, index) => (index * 19 + Math.floor(index / 11)) % 97,
      );
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.font = "12px monospace";
      context.fillStyle = getComputedStyle(canvas).getPropertyValue("--orange");
      paint();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();
    const stop = watchGraphic(hero, calm, (time) => {
      const step = Math.floor(time * 12);
      if (step === tick || time === 0) return;
      tick = step;
      for (let index = step % 23; index < letters.length; index += 23)
        letters[index] = (letters[index] + 17) % 97;
      paint();
    });
    const show = new IntersectionObserver(([entry]) => {
      canvas.style.visibility = entry.isIntersecting ? "visible" : "hidden";
    });
    show.observe(hero);
    return () => {
      stop();
      resizeObserver.disconnect();
      show.disconnect();
      canvas.width = canvas.height = 0;
    };
  }, [calm]);

  return (
    <canvas
      ref={canvasRef}
      className="theme-graphics neon-glitch"
      aria-hidden="true"
    />
  );
}
