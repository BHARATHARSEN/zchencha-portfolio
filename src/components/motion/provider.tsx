"use client";
import { createContext, useContext, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger, Flip, SplitText, useGSAP);
const ScrollContext = createContext<{ current: Lenis | null }>({
  current: null,
});
export const useScroller = () => useContext(ScrollContext);
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const scroller = useRef<Lenis | null>(null);
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const lenis = new Lenis({ smoothWheel: true, lerp: 0.085 });
        scroller.current = lenis;
        document.documentElement.classList.add("js-motion");
        const tick = (seconds: number) => lenis.raf(seconds * 1000);
        gsap.ticker.lagSmoothing(0);
        gsap.ticker.add(tick);
        lenis.on("scroll", ScrollTrigger.update);
        const navigate = (event: MouseEvent) => {
          if (
            event.defaultPrevented ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey
          )
            return;
          const link = (event.target as Element).closest<HTMLAnchorElement>(
            'a[href^="#"]',
          );
          const target = link && document.getElementById(link.hash.slice(1));
          if (!target || !link) return;
          event.preventDefault();
          history.pushState(null, "", link.hash);
          const pin = ScrollTrigger.getAll().find(
            (trigger) => trigger.pin === target,
          );
          lenis.scrollTo(pin ? Math.max(0, pin.start - 72) : target, {
            offset: pin ? 0 : -72,
            force: true,
          });
          if (target.id === "main") target.focus({ preventScroll: true });
        };
        document.addEventListener("click", navigate);
        return () => {
          document.removeEventListener("click", navigate);
          gsap.ticker.remove(tick);
          lenis.destroy();
          scroller.current = null;
          document.documentElement.classList.remove("js-motion");
        };
      });
      return () => media.revert();
    },
    { scope: root },
  );
  return (
    <ScrollContext.Provider value={scroller}>
      <div ref={root}>{children}</div>
    </ScrollContext.Provider>
  );
}
