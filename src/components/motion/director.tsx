"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";
export function useHomeMotion({
  root,
}: {
  root: React.RefObject<HTMLDivElement | null>;
}) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          isMobile: "(max-width: 1023px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        ({ conditions }) => {
          if (conditions?.reduceMotion) return;
          const listeners = new AbortController();
          const options = { signal: listeners.signal, passive: true };
          const cursor = window.matchMedia("(pointer:fine)").matches
            ? document.createElement("span")
            : null;
          if (cursor) {
            cursor.className = "custom-cursor";
            cursor.setAttribute("aria-hidden", "true");
            document.body.append(cursor);
            const x = gsap.quickTo(cursor, "x", { duration: 0.16 });
            const y = gsap.quickTo(cursor, "y", { duration: 0.16 });
            window.addEventListener(
              "pointermove",
              (event) => {
                x(event.clientX);
                y(event.clientY);
                cursor.textContent = (event.target as Element).closest(
                  ".video-card",
                )
                  ? "Play"
                  : "";
              },
              options,
            );
            for (const pill of document.querySelectorAll<HTMLElement>(
              "[data-magnetic]",
            )) {
              const moveX = gsap.quickTo(pill, "x", { duration: 0.2 });
              const moveY = gsap.quickTo(pill, "y", { duration: 0.2 });
              pill.addEventListener(
                "pointermove",
                (event) => {
                  const bounds = pill.getBoundingClientRect();
                  moveX(
                    (event.clientX - bounds.left - bounds.width / 2) * 0.16,
                  );
                  moveY(
                    (event.clientY - bounds.top - bounds.height / 2) * 0.16,
                  );
                },
                options,
              );
              pill.addEventListener(
                "pointerleave",
                () => {
                  moveX(0);
                  moveY(0);
                },
                options,
              );
            }
          }
          const marquee = gsap.to(".marquee-track", {
            xPercent: -25,
            repeat: -1,
            ease: "none",
            duration: 24,
          });
          const speed = gsap.quickTo(marquee, "timeScale", { duration: 0.5 });
          const skew = gsap.quickTo(".marquee-track", "skewX", {
            duration: 0.4,
          });
          const curtain = document.querySelector<HTMLElement>(".intro-curtain");
          if (curtain && !sessionStorage.getItem("portfolio-intro")) {
            sessionStorage.setItem("portfolio-intro", "1");
            curtain.hidden = false;
            const counter = curtain.querySelector("output");
            const name = SplitText.create(curtain.querySelector("strong"), {
              type: "chars",
              mask: "chars",
            });
            const dismiss = () => {
              curtain.hidden = true;
            };
            const sequence = gsap.timeline({ onComplete: dismiss });
            sequence
              .from(name.chars, {
                yPercent: 100,
                stagger: 0.025,
                duration: 0.35,
              })
              .to(
                counter,
                { textContent: 100, snap: { textContent: 1 }, duration: 0.7 },
                0,
              )
              .to(curtain, {
                yPercent: -101,
                duration: 0.45,
                ease: "power4.inOut",
              });
            curtain.addEventListener("click", dismiss, options);
            window.addEventListener("wheel", dismiss, options);
            window.addEventListener("touchstart", dismiss, options);
            window.addEventListener(
              "keydown",
              (event) => {
                if (event.key === "Escape" || event.key === "Tab") dismiss();
              },
              options,
            );
          }
          const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
          intro
            .from(".nav-inner", { y: -18, opacity: 0, duration: 0.65 })
            .from(
              ".hero-title-line",
              { yPercent: 110, duration: 1, stagger: 0.07 },
              "-=0.2",
            )
            .from(
              ".hero-kicker, .hero-bottom",
              { y: 18, opacity: 0, duration: 0.65, stagger: 0.1 },
              "-=0.45",
            );

          const heroWords = document.querySelector(".hero-title");
          if (heroWords) {
            const split = SplitText.create(heroWords, {
              type: "chars",
              charsClass: "hero-char",
              aria: "auto",
            });
            gsap.from(split.chars, {
              yPercent: 110,
              duration: 0.8,
              stagger: 0.018,
              ease: "power4.out",
              delay: 0.15,
            });
          }

          if (conditions?.isDesktop) {
            gsap.to(".hero-visual", {
              clipPath: "inset(0% round 0px)",

              ease: "none",
              scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "+=120%",
                scrub: 1,
                pin: ".hero",
                refreshPriority: 3,
                invalidateOnRefresh: true,
              },
            });
            gsap.to(".hero-copy", {
              y: -90,
              scale: 0.86,
              opacity: 0.25,
              ease: "none",
              scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "+=100%",
                scrub: 1,
              },
            });

            const track = document.querySelector<HTMLElement>(".video-track");
            const viewport =
              document.querySelector<HTMLElement>(".video-viewport");
            if (track && viewport) {
              const travel = () =>
                Math.max(0, track.scrollWidth - viewport.clientWidth);
              const rail = gsap.to(track, {
                x: () => -travel(),
                ease: "none",
                scrollTrigger: {
                  trigger: ".video-stage",
                  start: "top 90px",
                  end: () => `+=${travel() + window.innerWidth}`,
                  pin: ".video-stage",
                  scrub: 1,
                  invalidateOnRefresh: true,
                },
              });
              const progress = document.querySelector(".reel-progress");
              rail.eventCallback("onUpdate", () => {
                if (progress)
                  progress.textContent =
                    String(1 + Math.round(rail.progress() * 4)).padStart(
                      2,
                      "0",
                    ) + " / 05";
              });
              for (const card of document.querySelectorAll<HTMLElement>(
                ".video-card",
              )) {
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
                      scrub: true,
                    },
                  },
                );
              }
            }

            for (const row of document.querySelectorAll<HTMLElement>(
              ".project-row",
            )) {
              const photo = row.querySelector(".project-preview");
              const x = gsap.quickTo(photo, "x", { duration: 0.3 });
              const y = gsap.quickTo(photo, "y", { duration: 0.3 });
              const tilt = gsap.quickTo(photo, "rotation", { duration: 0.25 });
              row.addEventListener(
                "pointermove",
                (event) => {
                  const box = row.getBoundingClientRect();
                  x(event.clientX - box.right + box.width * 0.1 + 100);
                  y(event.clientY - box.top - box.height / 2);
                  tilt(gsap.utils.clamp(-5, 5, event.movementX * 0.15));
                },
                options,
              );
            }
            gsap.fromTo(
              ".about-photo img",
              { yPercent: -6, scale: 1.15 },
              {
                yPercent: 6,
                ease: "none",
                scrollTrigger: {
                  trigger: ".about",
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1,
                },
              },
            );
            const gallery = document.querySelector(".gallery-grid");
            if (gallery) {
              const items = gsap.utils.toArray<HTMLElement>(".gallery-item");
              const initial = Flip.getState(items);
              gallery.classList.add("gallery-settled");
              Flip.from(initial, {
                duration: 1,
                ease: "power2.inOut",
                scale: true,
                scrollTrigger: {
                  trigger: ".gallery-stage",
                  start: "top 90px",
                  end: "+=75%",
                  scrub: 1,
                  pin: ".gallery-stage",
                },
              });
            }
          }

          gsap.utils
            .toArray<HTMLElement>(".about-copy .body-copy")
            .forEach((text) => {
              if (!conditions?.isDesktop) return;
              const split = SplitText.create(text, {
                type: "words",
                wordsClass: "about-word",
                aria: "auto",
              });
              gsap.fromTo(
                split.words,
                { opacity: 0.2 },
                {
                  opacity: 1,
                  stagger: 0.04,
                  ease: "none",
                  scrollTrigger: {
                    trigger: ".about",
                    pin: true,
                    refreshPriority: 2,
                    start: "top top",
                    end: "+=65%",
                    scrub: 1,
                  },
                },
              );
            });

          gsap.utils
            .toArray<HTMLElement>(".section-heading h2, .contact-copy h2")
            .forEach((heading) => {
              gsap.from(heading, {
                y: 26,
                opacity: 0,
                duration: 0.7,
                ease: "power3.out",
                immediateRender: false,
                scrollTrigger: {
                  trigger: heading,
                  start: "top 88%",
                  once: true,
                },
              });
            });

          ScrollTrigger.create({
            trigger: document.body,
            start: 0,
            end: "max",
            onUpdate: (self) => {
              speed(1 + Math.min(3, Math.abs(self.getVelocity()) / 1200));
              skew(gsap.utils.clamp(-6, 6, self.getVelocity() / 500));
              gsap.set(".scroll-progress", { scaleX: self.progress });
              const header = document.querySelector(".topbar");
              if (header)
                header.classList.toggle(
                  "nav-hidden",
                  self.direction === 1 && self.scroll() > 240,
                );
            },
          });

          const nav =
            document.querySelectorAll<HTMLAnchorElement>(".nav-inner nav a");
          for (const link of nav) {
            ScrollTrigger.create({
              trigger: link.hash,
              start: "top 45%",
              end: "bottom 45%",
              onToggle(self) {
                if (self.isActive)
                  nav.forEach((other) => {
                    if (link === other)
                      other.setAttribute("aria-current", "location");
                    else other.removeAttribute("aria-current");
                  });
              },
            });
          }
          for (const value of document.querySelectorAll<HTMLElement>(
            ".stat-value",
          )) {
            const final = Number(value.dataset.value);
            gsap.fromTo(
              value,
              { textContent: 0 },
              {
                textContent: final,
                snap: { textContent: Number.isInteger(final) ? 1 : 0.1 },
                duration: 0.8,
                immediateRender: false,
                scrollTrigger: { trigger: value, start: "top 90%", once: true },
              },
            );
          }
          gsap.from(".footer-mark", {
            y: 24,
            duration: 0.6,
            immediateRender: false,
            scrollTrigger: {
              trigger: ".footer",
              start: "top bottom",
              once: true,
            },
          });
          const images = [...document.images];
          const refresh = () => ScrollTrigger.refresh();
          void document.fonts.ready.then(refresh);
          images.forEach((image) =>
            image.addEventListener("load", refresh, { once: true }),
          );
          return () => {
            images.forEach((image) =>
              image.removeEventListener("load", refresh),
            );
            document
              .querySelector(".gallery-grid")
              ?.classList.remove("gallery-settled");
            listeners.abort();
            cursor?.remove();
            if (curtain) curtain.hidden = true;
          };
        },
      );
      return () => {
        mm.revert();
      };
    },
    { scope: root },
  );
}
