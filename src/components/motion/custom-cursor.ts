import gsap from "gsap";

export function installCustomCursor(options: AddEventListenerOptions) {
  const cursor = document.createElement("span");
  const dot = document.createElement("span");
  const label = document.createElement("span");
  cursor.className = "custom-cursor";
  dot.className = "cursor-dot";
  cursor.setAttribute("aria-hidden", "true");
  dot.setAttribute("aria-hidden", "true");
  cursor.append(label);
  document.body.append(cursor, dot);

  const ringX = gsap.quickTo(cursor, "x", { duration: 0.45, ease: "power3" });
  const ringY = gsap.quickTo(cursor, "y", { duration: 0.45, ease: "power3" });
  const dotX = gsap.quickTo(dot, "x", { duration: 0.2, ease: "power3" });
  const dotY = gsap.quickTo(dot, "y", { duration: 0.2, ease: "power3" });
  let point: { x: number; y: number } | null = null;
  const updateLabel = () => {
    if (!point) return;
    const target = document.elementFromPoint(point.x, point.y);
    const text = target?.closest(".video-card")
      ? "Play"
      : target?.closest(".project-row, .gallery-item")
        ? "View"
        : "";
    if (label.textContent !== text) {
      label.textContent = text;
      cursor.classList.toggle("cursor-active", Boolean(text));
    }
  };
  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse") return;
      const { clientX: x, clientY: y } = event;
      point = { x, y };
      ringX(x);
      ringY(y);
      dotX(x);
      dotY(y);
      cursor.dataset.visible = dot.dataset.visible = "true";
      updateLabel();
    },
    options,
  );
  document.documentElement.addEventListener(
    "pointerleave",
    () => {
      cursor.dataset.visible = dot.dataset.visible = "false";
      point = null;
    },
    options,
  );

  return {
    updateLabel,
    remove() {
      cursor.remove();
      dot.remove();
    },
  };
}
