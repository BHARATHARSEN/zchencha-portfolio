import gsap from "gsap";
import type { VariantContext } from "./shared";

export { installCustomCursor } from "../custom-cursor";
export { workVariant } from "./work";

export function heroPointerVariant({
  select,
  all,
  desktop,
  options,
  calm,
}: VariantContext) {
  if (!desktop) return;
  const hero = select(".hero");
  const heroImage = select<HTMLImageElement>(".hero-image img");
  const panX = gsap.quickTo(heroImage, "x", {
    duration: 0.6,
    ease: "power3",
  });
  const panY = gsap.quickTo(heroImage, "y", {
    duration: 0.6,
    ease: "power3",
  });
  hero.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse") return;
      panX((event.clientX / innerWidth - 0.5) * (calm ? 14.4 : 36));
      panY((event.clientY / innerHeight - 0.5) * (calm ? 14.4 : 36));
    },
    options,
  );
  hero.addEventListener(
    "pointerleave",
    () => {
      panX(0);
      panY(0);
    },
    options,
  );

  for (const pill of all("[data-magnetic]")) {
    const x = gsap.quickTo(pill, "x", {
      duration: 0.3,
      ease: "power3",
    });
    const y = gsap.quickTo(pill, "y", {
      duration: 0.3,
      ease: "power3",
    });
    let box: DOMRect;
    pill.addEventListener(
      "pointerenter",
      () => {
        box = pill.getBoundingClientRect();
      },
      options,
    );
    pill.addEventListener(
      "pointermove",
      (event) => {
        if (!box || event.pointerType !== "mouse") return;
        const dx = event.clientX - box.left - box.width / 2;
        const dy = event.clientY - box.top - box.height / 2;
        const strength = Math.min(
          0.3,
          (box.height * 0.15) / Math.max(1, Math.hypot(dx, dy)),
        );
        x(dx * strength * (calm ? 0.4 : 1));
        y(dy * strength * (calm ? 0.4 : 1));
      },
      options,
    );
    pill.addEventListener(
      "pointerleave",
      () => {
        x(0);
        y(0);
      },
      options,
    );
  }
}
