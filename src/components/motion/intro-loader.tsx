"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { site } from "@/data/site";

export function IntroLoader() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(
        "(prefers-reduced-motion: no-preference)",
        (_context, contextSafe) => {
          const curtain = root.current;
          if (!curtain || window.scrollY || location.hash) return;
          try {
            if (sessionStorage.getItem("zc-intro-seen")) return;
            sessionStorage.setItem("zc-intro-seen", "1");
          } catch {
            return;
          }

          curtain.hidden = false;
          const listeners = new AbortController();
          const options = { signal: listeners.signal, passive: true };
          const counter = curtain.querySelector("span[data-counter]");
          const wordmark = curtain.querySelector("strong");
          const timeline = gsap.timeline({ onComplete: finish });
          function finish() {
            curtain!.hidden = true;
            listeners.abort();
            curtain!.dispatchEvent(
              new Event("zc:intro-end", { bubbles: true }),
            );
          }
          const skip = () => {
            timeline.kill();
            finish();
          };

          timeline
            .fromTo(
              counter,
              { textContent: 0 },
              {
                textContent: 100,
                snap: { textContent: 1 },
                duration: 1.15,
                ease: "none",
              },
            )
            .to(
              curtain,
              { yPercent: -100, duration: 0.55, ease: "power4.inOut" },
              1.05,
            );
          void document.fonts.ready.then(() => {
            if (!wordmark || listeners.signal.aborted || !contextSafe) return;
            contextSafe(() => {
              const split = SplitText.create(wordmark, {
                type: "chars",
                mask: "chars",
              });
              gsap.fromTo(
                split.chars,
                { yPercent: 110 },
                {
                  yPercent: 0,
                  stagger: 0.02,
                  duration: 0.7,
                  ease: "power4.out",
                },
              );
            })();
          });
          curtain.addEventListener("click", skip, options);
          window.addEventListener("wheel", skip, options);
          window.addEventListener("touchstart", skip, options);
          window.addEventListener("scroll", skip, options);
          window.addEventListener(
            "keydown",
            (event) => {
              if (event.key === "Escape" || event.key === "Tab") skip();
            },
            options,
          );
          return () => {
            listeners.abort();
            curtain.hidden = true;
          };
        },
      );
      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="intro-curtain" hidden aria-hidden="true">
      <strong>{site.name}</strong>
      <span data-counter>0</span>
    </div>
  );
}
