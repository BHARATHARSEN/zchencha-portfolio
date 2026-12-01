"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { RefObject } from "react";
import { heroVariant, enterHeroVariant } from "./variants/hero";
import { marqueeVariant } from "./variants/marquee";
import { aboutVariant } from "./variants/about";
import { reelsVariant } from "./variants/reels";
import { workVariant } from "./variants/work";
import { galleryVariant } from "./variants/gallery";
import { revealVariant, contactVariant } from "./variants/reveal";
import { installCustomCursor } from "./custom-cursor";

export function useHomeMotion({
  root,
}: {
  root: RefObject<HTMLDivElement | null>;
}) {
  useGSAP(
    () => {
      const page = root.current;
      if (!page) return;
      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          isMobile: "(max-width: 1023px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
          finePointer: "(pointer: fine)",
        },
        (context, contextSafe) => {
          if (context.conditions?.reduceMotion || !contextSafe) return;
          const desktop = Boolean(context.conditions?.isDesktop);
          const pointer = Boolean(context.conditions?.finePointer);
          const listeners = new AbortController();
          const options = { signal: listeners.signal, passive: true };
          const select = <T extends HTMLElement = HTMLElement>(
            selector: string,
          ) => page.querySelector<T>(selector)!;
          const all = <T extends HTMLElement = HTMLElement>(selector: string) =>
            Array.from(page.querySelectorAll<T>(selector));

          const ctx = { page, select, all, desktop, pointer, options };
          const header = select(".topbar");
          const heroImage = select<HTMLImageElement>(".hero-image img");
          const band = select(".marquee");
          const cursor = pointer ? installCustomCursor(options) : null;

          heroVariant(ctx);

          if (pointer && desktop) {
          workVariant(ctx);

          const { states, skew, marquee, speedReset, live } = marqueeVariant(ctx);

          reelsVariant(ctx);
          galleryVariant(ctx);

          let lastDirection = false;
          const nav = all<HTMLAnchorElement>(
            ".nav-inner nav a, .mobile-menu nav a",
          );
          let currentSection = "";
          const sections = [...new Set(nav.map((link) => link.hash))].map(
            (hash) => select(hash),
          );
          const anchors = [0, ...sections.map(() => 0)];
          const updateAnchors = () => {
            for (const [index, section] of sections.entries()) {
              const pin = ScrollTrigger.getAll().find(
                (trigger) => trigger.pin === section,
              );
              anchors[index + 1] =
                pin?.start ?? scrollY + section.getBoundingClientRect().top;
            }
          };
          ScrollTrigger.addEventListener("refresh", updateAnchors);
          gsap.fromTo(
            ".scroll-progress",
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                start: "top top",
                end: "max",
                scrub: 0.3,
                onUpdate: (self) => {
                  const y = self.scroll();
                  const hidden = self.direction === 1 && y >= 80;
                  if (hidden !== lastDirection) {
                    header.classList.toggle("nav-hidden", hidden);
                    lastDirection = hidden;
                  }
                  let index = anchors.length - 1;
                  while (index > 0 && anchors[index] > y + 128) index -= 1;
                  const section = sections[index - 1]?.id ?? "";
                  if (currentSection !== section) {
                    currentSection = section;
                    for (const link of nav) {
                      if (link.hash === "#" + section)
                        link.setAttribute("aria-current", "location");
                      else link.removeAttribute("aria-current");
                    }
                  }
                  cursor?.updateLabel();
                  if (!desktop || !states.get(band)) return;
                  const velocity = self.getVelocity();
                  skew(gsap.utils.clamp(-8, 8, velocity / 400));
                  marquee.timeScale(
                    gsap.utils.clamp(0.6, 1.8, 1 + velocity / 2400),
                  );
                  speedReset.restart(true);
                },
              },
            },
          );

          const enterHero = contextSafe(() => enterHeroVariant(ctx));

          const setupText = contextSafe(() => {
            if (listeners.signal.aborted) return;
            if (!select(".intro-curtain").hidden)
              page.addEventListener("zc:intro-end", () => enterHero(), {
                ...options,
                once: true,
              });
            else enterHero();

            aboutVariant(ctx);
            contactVariant(ctx);
            ScrollTrigger.refresh();
            void heroImage
              .decode()
              .catch(() => {})
              .then(() => {
                if (!listeners.signal.aborted) ScrollTrigger.refresh();
              });
            page.dataset.motionReady = "true";
          });
          void document.fonts.ready.then(() => setupText());

          revealVariant(ctx);
          return () => {
            delete page.dataset.motionReady;
            listeners.abort();
            live.disconnect();
            speedReset.kill();
            cursor?.remove();
            ScrollTrigger.removeEventListener("refresh", updateAnchors);
            header.classList.remove("nav-hidden");
            for (const link of nav) link.removeAttribute("aria-current");
          };
        },
        page,
      );
      return () => mm.revert();
    },
    { scope: root },
  );
}
