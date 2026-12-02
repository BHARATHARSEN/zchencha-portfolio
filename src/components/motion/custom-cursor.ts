import gsap from "gsap";

import type { MotionPreset } from "@/themes/types";

export function installCustomCursor(
  options: AddEventListenerOptions,
  { kind, ringLag, dotLag }: MotionPreset["cursor"],
  calm: boolean,
) {
  const cursor = document.createElement("span");
  const dot = document.createElement("span");
  const label = document.createElement("span");
  cursor.className = "custom-cursor";
  dot.className = "cursor-dot";
  cursor.setAttribute("aria-hidden", "true");
  dot.setAttribute("aria-hidden", "true");
  cursor.dataset.kind = dot.dataset.kind = kind;
  cursor.append(label);
  document.body.append(cursor, dot);

  const ringX = gsap.quickTo(cursor, "x", {
    duration: ringLag,
    ease: "power3",
  });
  const ringY = gsap.quickTo(cursor, "y", {
    duration: ringLag,
    ease: "power3",
  });
  const dotX = gsap.quickTo(dot, "x", { duration: dotLag, ease: "power3" });
  const dotY = gsap.quickTo(dot, "y", { duration: dotLag, ease: "power3" });
  let point: { x: number; y: number } | null = null;
  const updateLabel = () => {
    if (calm || !point) return;
    const target = document.elementFromPoint(point.x, point.y);
    const text = target?.closest(".video-card")
      ? kind === "crosshair"
        ? "> PLAY"
        : "Play"
      : target?.closest(".project-row, .gallery-item")
        ? kind === "crosshair"
          ? "> VIEW"
          : kind === "serif-dot"
            ? "Read"
            : "View"
        : "";
    if (label.textContent !== text) {
      label.textContent = text;
      cursor.classList.toggle("cursor-active", Boolean(text));
    }
  };
  function move(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    const { clientX: x, clientY: y } = event;
    point = { x, y };
    ringX(x);
    ringY(y);
    dotX(x);
    dotY(y);
    cursor.dataset.visible = dot.dataset.visible = "true";
    updateLabel();
  }
  window.addEventListener("pointermove", move, options);
  document.documentElement.addEventListener(
    "pointerleave",
    () => {
      cursor.dataset.visible = dot.dataset.visible = "false";
      point = null;
    },
    options,
  );

  return {
    move,
    updateLabel,
    remove() {
      cursor.remove();
      dot.remove();
    },
  };
}
