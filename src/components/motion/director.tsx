"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";
import type { RefObject } from "react";
import { site, videos } from "@/data/site";
import { installCustomCursor } from "./custom-cursor";

const relativePin = (
  end: string,
  refreshPriority: number,
): ScrollTrigger.Vars => ({
  pin: true,
  start: "top top",
  end,
  scrub: 1,
  invalidateOnRefresh: true,
  refreshPriority,
});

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

          const hero = select(".hero");
          const header = select(".topbar");
          const heroImage = select<HTMLImageElement>(".hero-image img");
          const band = select(".marquee");
          const bandTrack = select(".marquee-track");
          const about = select(".about");
          const stage = select(".video-stage");
          const viewport = select(".video-viewport");
          const track = select(".video-track");
          const reelProgress = select(".reel-progress");
          const gallery = select(".gallery-stage");
          const galleryGrid = select(".gallery-grid");
          const galleryItems = all(".gallery-item");
          const cursor = pointer ? installCustomCursor(options) : null;

          if (desktop) {
            const heroTimeline = gsap.timeline({
              scrollTrigger: { trigger: hero, ...relativePin("+=120%", 4) },
            });
            heroTimeline
              .fromTo(
                ".hero-visual",
                { clipPath: "inset(15% 5% 12% 52% round 28px)" },
                {
                  clipPath: "inset(0% 0% 0% 0% round 0px)",
                  ease: "none",
                  duration: 1,
                },
                0,
              )
              .fromTo(
                ".hero-image",
                { xPercent: 24, scale: 0.88 },
                { xPercent: 0, scale: 1, ease: "none", duration: 1 },
                0,
              )
              .fromTo(
                ".hero-title",
                { scale: 1, yPercent: 0, opacity: 1 },
                {
                  scale: 0.72,
                  yPercent: -28,
                  opacity: 0,
                  ease: "none",
                  duration: 1,
                },
                0,
              );
          }

          if (pointer && desktop) {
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
                panX((event.clientX / innerWidth - 0.5) * 36);
                panY((event.clientY / innerHeight - 0.5) * 36);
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
                  x(dx * strength);
                  y(dy * strength);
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

            for (const row of all(".project-row")) {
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
                  y(event.clientY - box.top - box.height / 2);
                  tilt(gsap.utils.clamp(-8, 8, event.movementX * 0.15));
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

          const marquee = gsap.to(bandTrack, {
            xPercent: -25,
            repeat: -1,
            ease: "none",
            duration: 28,
            paused: true,
          });
          const skew = gsap.quickTo(bandTrack, "skewX", {
            duration: 0.4,
            ease: "power2.out",
          });
          const speedReset = gsap
            .delayedCall(0.12, () => {
              skew(0);
              marquee.timeScale(1);
            })
            .pause();
          const cue = gsap.fromTo(
            ".hero-scroll-line",
            { scaleY: 0.2 },
            {
              scaleY: 1,
              duration: 1.4,
              yoyo: true,
              repeat: -1,
              ease: "power1.inOut",
              paused: true,
            },
          );
          const kicker = select(".kicker-format");
          const rotate = gsap.timeline({ paused: true, repeat: -1 });
          rotate
            .fromTo(
              kicker,
              { yPercent: 0 },
              { yPercent: -110, duration: 0.55, ease: "power3.inOut" },
              2.2,
            )
            .set(kicker, { textContent: site.heroKicker[1], yPercent: 110 })
            .to(kicker, { yPercent: 0, duration: 0.55, ease: "power3.inOut" })
            .to(
              kicker,
              { yPercent: -110, duration: 0.55, ease: "power3.inOut" },
              4.4,
            )
            .set(kicker, { textContent: site.heroKicker[0], yPercent: 110 })
            .to(kicker, { yPercent: 0, duration: 0.55, ease: "power3.inOut" });
          const states = new Map<Element, boolean>();
          const updateLoops = () => {
            marquee.paused(document.hidden || !states.get(band));
            cue.paused(document.hidden || !states.get(hero));
            rotate.paused(document.hidden || !states.get(hero));
          };
          const live = new IntersectionObserver((entries) => {
            for (const entry of entries)
              states.set(entry.target, entry.isIntersecting);
            updateLoops();
          });
          live.observe(band);
          live.observe(hero);
          document.addEventListener("visibilitychange", updateLoops, options);

          if (desktop) {
            const travel = () =>
              Math.max(1, track.scrollWidth - viewport.clientWidth);
            const rail = gsap.to(track, {
              x: () => -travel(),
              ease: "none",
              scrollTrigger: {
                trigger: stage,
                ...relativePin("+=1", 2),
                anticipatePin: 1,
                end: () => "+=" + travel(),
                onUpdate: (self) => {
                  const count = String(videos.length).padStart(2, "0");
                  reelProgress.textContent =
                    String(
                      1 + Math.round(self.progress * (videos.length - 1)),
                    ).padStart(2, "0") +
                    " / " +
                    count;
                },
              },
            });
            for (const card of all(".video-card")) {
              card.addEventListener(
                "focus",
                () => {
                  const pin = rail.scrollTrigger;
                  if (!pin || !card.matches(":focus-visible")) return;
                  const distance = gsap.utils.clamp(
                    0,
                    travel(),
                    card.offsetLeft - track.offsetLeft,
                  );
                  window.scrollTo(
                    0,
                    pin.start + (distance / travel()) * (pin.end - pin.start),
                  );
                  ScrollTrigger.update();
                  rail.progress(distance / travel());
                },
                options,
              );
              gsap.fromTo(
                card.querySelector("img"),
                { xPercent: -3, scale: 1.08 },
                {
                  xPercent: 3,
                  ease: "none",
                  scrollTrigger: {
                    trigger: card,
                    containerAnimation: rail,
                    start: "left right",
                    end: "right left",
                    scrub: 1,
                    invalidateOnRefresh: true,
                  },
                },
              );
            }

            galleryGrid.classList.add("gallery-scattered");
            const initial = Flip.getState(galleryItems);
            galleryGrid.classList.remove("gallery-scattered");
            const flip = Flip.from(initial, {
              absolute: true,
              scale: true,
              duration: 1,
              ease: "none",
            });
            gsap
              .timeline({
                scrollTrigger: {
                  trigger: gallery,
                  ...relativePin("+=150%", 1),
                },
              })
              .add(flip, 0)
              .fromTo(
                ".gallery-caption",
                { opacity: 0, y: 16 },
                { opacity: 1, y: 0, duration: 0.5, ease: "none" },
                0.5,
              );
          }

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

          const enterHero = contextSafe(() => {
            if (scrollY >= innerHeight || location.hash) return;
            if (desktop) {
              const split = SplitText.create(select(".hero-title-line"), {
                type: "chars",
                mask: "chars",
              });
              gsap.fromTo(
                split.chars,
                { yPercent: 110 },
                {
                  yPercent: 0,
                  stagger: 0.03,
                  duration: 1.1,
                  ease: "power4.out",
                  delay: 0.05,
                  onComplete: () => split.revert(),
                },
              );
            } else {
              gsap.fromTo(
                ".hero-title",
                { y: 28, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
              );
            }
          });

          const setupText = contextSafe(() => {
            if (listeners.signal.aborted) return;
            if (!select(".intro-curtain").hidden)
              page.addEventListener("zc:intro-end", () => enterHero(), {
                ...options,
                once: true,
              });
            else enterHero();

            const words = SplitText.create(select(".about-copy .body-copy"), {
              type: "words",
              wordsClass: "about-word",
              tag: "span",
            });
            if (desktop) {
              gsap
                .timeline({
                  scrollTrigger: {
                    trigger: about,
                    ...relativePin("+=160%", 3),
                  },
                })
                .fromTo(
                  words.words,
                  { opacity: 0.15 },
                  { opacity: 1, stagger: 0.04, duration: 0.3, ease: "none" },
                  0,
                )
                .fromTo(
                  ".about-photo img",
                  { yPercent: -10, scale: 1.23 },
                  { yPercent: 10, scale: 1.23, duration: 2.3, ease: "none" },
                  0,
                );
            } else {
              gsap.fromTo(
                words.words,
                { opacity: 0.5 },
                {
                  opacity: 1,
                  duration: 0.9,
                  stagger: 0.02,
                  ease: "power3.out",
                  immediateRender: false,
                  scrollTrigger: {
                    trigger: about,
                    start: "top 75%",
                    once: true,
                  },
                },
              );
            }

            SplitText.create(select(".contact-copy h2"), {
              type: "lines",
              mask: "lines",
              autoSplit: true,
              onSplit: (split) =>
                gsap.fromTo(
                  split.lines,
                  { yPercent: 110 },
                  {
                    yPercent: 0,
                    stagger: 0.08,
                    duration: 0.9,
                    ease: "power4.out",
                    immediateRender: false,
                    scrollTrigger: {
                      trigger: ".contact-copy",
                      start: "top 75%",
                      once: true,
                    },
                  },
                ),
            });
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

          for (const value of all(".stat-value")) {
            const final = Number(value.dataset.value);
            gsap.fromTo(
              value,
              { textContent: 0 },
              {
                textContent: final,
                snap: { textContent: Number.isInteger(final) ? 1 : 0.1 },
                duration: 1.4,
                ease: "power2.out",
                immediateRender: false,
                scrollTrigger: { trigger: value, start: "top 80%", once: true },
              },
            );
          }

          for (const element of all("[data-reveal]")) {
            gsap.fromTo(
              element,
              { y: 40, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.9,
                ease: "power3.out",
                immediateRender: false,
                scrollTrigger: {
                  trigger: element,
                  start: "top 80%",
                  toggleActions: "play none none none",
                },
              },
            );
          }
          gsap.fromTo(
            ".footer-mark",
            { clipPath: "inset(0 0 100% 0)" },
            {
              clipPath: "inset(0 0 0% 0)",
              duration: 1,
              ease: "power3.out",
              immediateRender: false,
              scrollTrigger: {
                trigger: ".footer-mark",
                start: "top 90%",
                once: true,
              },
            },
          );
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
