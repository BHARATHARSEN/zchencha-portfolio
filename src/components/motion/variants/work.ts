import gsap from "gsap";
import type { VariantContext } from "./shared";

export function workVariant({ all, desktop, pointer, options, calm }: VariantContext) {
  if (!pointer || !desktop) return;
    for (const row of all(".project-row")) {
      const travel = calm ? 0.4 : 1;
    const photo = row.querySelector(".project-preview");
      const x = gsap.quickTo(photo, "x", {
        duration: 0.45,
        ease: "power3",
      });
      const y = gsap.quickTo(photo, "y", {
        duration: 0.45,
        ease: "power3",
      });
      const tilt = gsap.quickTo(photo, "rotation", {
        duration: 0.45,
        ease: "power3",
      });
      let box: DOMRect;
      row.addEventListener(
        "pointerenter",
        () => {
          box = row.getBoundingClientRect();
        },
        options,
      );
      row.addEventListener(
        "pointermove",
        (event) => {
          if (!box || event.pointerType !== "mouse") return;
          x(
            gsap.utils.clamp(
              -box.width / 2,
              80,
              event.clientX - box.right + box.width * 0.1 + 100,
            ),
          );
          y((event.clientY - box.top - box.height / 2) * travel);
          tilt(gsap.utils.clamp(-8, 8, event.movementX * 0.15) * travel);
        },
        options,
      );
      row.addEventListener(
        "pointerleave",
        () => {
          x(0);
          y(0);
          tilt(0);
        },
        options,
      );
    }
}
