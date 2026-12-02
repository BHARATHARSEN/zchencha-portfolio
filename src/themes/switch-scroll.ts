import type Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function captureSwitchScroll(lenis: Lenis | null) {
  const sectionTop = (section: HTMLElement) =>
    ScrollTrigger.getAll().find((trigger) => trigger.pin === section)?.start ??
    scrollY + section.getBoundingClientRect().top;
  const sections = Array.from(
    document.querySelectorAll<HTMLElement>(
      "#home, #about, #videos, #projects, #gallery, #socials, #contact",
    ),
  );
  const y = scrollY;
  const anchor = sections.reduce<HTMLElement | undefined>(
    (nearest, section) =>
      !nearest ||
      Math.abs(sectionTop(section) - y) < Math.abs(sectionTop(nearest) - y)
        ? section
        : nearest,
    undefined,
  );
  const offset = anchor ? y - sectionTop(anchor) : 0;
  lenis?.stop();
  return () => {
    ScrollTrigger.refresh();
    lenis?.resize();
    const position = anchor
      ? Math.max(
          0,
          Math.min(
            document.documentElement.scrollHeight - innerHeight,
            sectionTop(anchor) + offset,
          ),
        )
      : y;
    if (lenis) {
      lenis.scrollTo(position, { immediate: true, force: true });
      if (!document.querySelector(".theme-dialog[open]")) lenis.start();
    } else window.scrollTo(0, position);
    ScrollTrigger.update();
  };
}
