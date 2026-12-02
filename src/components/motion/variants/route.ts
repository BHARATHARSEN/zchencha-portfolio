import gsap from "gsap";
import type { MotionPreset } from "@/themes/types";

export function coverRoute(
  curtain: HTMLElement,
  route: MotionPreset["route"],
  reduce: boolean,
  href: string,
  arrive: () => void,
) {
  const columns = curtain.querySelectorAll(".route-col");
  const line = curtain.querySelector(".route-line");
  curtain.dataset.kind = route.kind;
  curtain.dataset.label =
    new URL(href, location.href).pathname
      .split("/")
      .filter(Boolean)
      .at(-1)
      ?.replaceAll("-", " ") ?? "Home";
  gsap.set(curtain, { clearProps: "transform,opacity" });
  gsap.set([...columns, line], { clearProps: "transform,opacity" });
  const timeline = gsap.timeline({ onComplete: arrive });
  if (reduce)
    return timeline.fromTo(
      curtain,
      { opacity: 0 },
      { opacity: 1, duration: 0.07 },
    );
  const { duration, ease } = { duration: route.out, ease: route.ease };
  switch (route.kind) {
    case "curtain-up":
      // Leave a strip of the page visible even when the navigation is slow.
      return timeline.fromTo(
        curtain,
        { yPercent: 100 },
        { yPercent: 13, duration, ease },
      );
    case "column-wipe":
      return timeline.fromTo(
        columns,
        { scaleY: 0, transformOrigin: "bottom" },
        {
          scaleY: 0.72,
          duration: duration - 0.16,
          stagger: 0.04,
          ease,
        },
      );
    case "scanline":
      return timeline
        .fromTo(curtain, { opacity: 0 }, { opacity: 0.8, duration, ease }, 0)
        .fromTo(
          line,
          { y: -2 },
          { y: () => innerHeight, duration, ease: "none" },
          0,
        );
    case "film-burn":
      return timeline.fromTo(
        curtain,
        { scale: 0.2, opacity: 0 },
        { scale: 2.4, opacity: 0.96, duration, ease },
      );
    case "hard-cut":
      return timeline
        .fromTo(
          curtain,
          { opacity: 0 },
          { opacity: 1, duration: 0.06, ease },
          0,
        )
        .to(curtain, { opacity: 1, duration: 0.12, ease: "none" });
    case "blur-dissolve":
      return timeline.fromTo(
        curtain,
        { opacity: 0 },
        { opacity: 0.95, duration, ease },
      );
  }
}

export function revealRoute(
  curtain: HTMLElement,
  route: MotionPreset["route"],
  reduce: boolean,
  finished: () => void,
) {
  const duration = reduce ? 0.07 : route.in;
  const timeline = gsap.timeline({ onComplete: finished });
  if (!reduce && route.kind === "curtain-up")
    return timeline.to(curtain, {
      yPercent: 100,
      duration,
      ease: "power2.out",
    });
  if (!reduce && route.kind === "column-wipe")
    return timeline.to(curtain.querySelectorAll(".route-col"), {
      scaleY: 0,
      duration: duration - 0.16,
      stagger: 0.04,
      transformOrigin: "bottom",
      ease: "power2.out",
    });
  return timeline.to(curtain, {
    opacity: 0,
    duration,
    ease: route.kind === "hard-cut" ? "steps(1)" : "power2.out",
  });
}
