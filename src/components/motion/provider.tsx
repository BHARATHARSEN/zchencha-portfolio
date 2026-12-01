"use client";

import { createContext, useContext, useLayoutEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useTheme } from "@/themes/context";
import { DEFAULT_THEME, isTheme } from "@/themes/registry";
import { coverRoute, revealRoute } from "./variants/route";
import type { MotionPreset } from "@/themes/types";
import { MOTION_PRESETS } from "@/themes/presets";

gsap.registerPlugin(ScrollTrigger, Flip, SplitText);

const ScrollContext = createContext<{ current: Lenis | null }>({
  current: null,
});
const TransitionContext = createContext<(href: string) => boolean>(() => false);
export const useScroller = () => useContext(ScrollContext);
export const useRouteTransition = () => useContext(TransitionContext);

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const { theme, switchScroll } = useTheme();
  const scroller = useRef<Lenis | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const curtain = useRef<HTMLDivElement>(null);
  const pending = useRef<string | null>(null);
  const tween = useRef<gsap.core.Timeline | null>(null);
  const route = useRef<MotionPreset["route"]>(MOTION_PRESETS.cinematic.route);
  const recovery = useRef<number | undefined>(undefined);
  const pathname = usePathname();
  const previous = useRef(pathname);
  const router = useRouter();

  function clearCurtain() {
    if (curtain.current) curtain.current.hidden = true;
    document.documentElement.classList.remove("is-routing");
  }

  useLayoutEffect(() => {
    const lenis = scroller.current;
    if (lenis) Object.assign(lenis.options, MOTION_PRESETS[theme].lenis);
  }, [theme]);

  useLayoutEffect(() => {
    switchScroll.current = () => {
      const sectionTop = (section: HTMLElement) =>
        ScrollTrigger.getAll().find((trigger) => trigger.pin === section)?.start
        ?? scrollY + section.getBoundingClientRect().top;
      const sections = Array.from(document.querySelectorAll<HTMLElement>(
        "#home, #about, #videos, #projects, #gallery, #socials, #contact",
      ));
      const y = scrollY;
      const anchor = sections.reduce<HTMLElement | undefined>((nearest, section) =>
        !nearest || Math.abs(sectionTop(section) - y) < Math.abs(sectionTop(nearest) - y)
          ? section : nearest, undefined);
      const offset = anchor ? y - sectionTop(anchor) : 0;
      const lenis = scroller.current;
      lenis?.stop();
      return () => {
        ScrollTrigger.refresh();
        lenis?.resize();
        const position = anchor
          ? Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, sectionTop(anchor) + offset))
          : y;
        if (lenis) {
          lenis.scrollTo(position, { immediate: true, force: true });
          if (!document.querySelector(".theme-dialog[open]")) lenis.start();
        } else window.scrollTo(0, position);
        ScrollTrigger.update();
      };
    };
    return () => { switchScroll.current = null; };
  }, [switchScroll]);

  const { contextSafe } = useGSAP(
    () => {
      const previousRestoration = history.scrollRestoration;
      ScrollTrigger.clearScrollMemory("manual");
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const lenis = new Lenis({
          autoRaf: false,
          smoothWheel: true,
          ...MOTION_PRESETS[theme].lenis,
          duration: 1.2,
          wheelMultiplier: 1,
          touchMultiplier: 1,
          virtualScroll: (event) => {
            const multiplier = event.event.type.startsWith("touch")
              ? lenis.options.touchMultiplier : lenis.options.wheelMultiplier;
            event.deltaX *= multiplier;
            event.deltaY *= multiplier;
            return true;
          },
          anchors: false,
        });
        Object.assign(lenis.options, MOTION_PRESETS[theme].lenis);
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
          if (location.hash !== link.hash)
            history.pushState(null, "", link.hash);
          const pin = ScrollTrigger.getAll().find(
            (trigger) => trigger.pin === target,
          );
          const top =
            pin?.start ?? window.scrollY + target.getBoundingClientRect().top;
          lenis.scrollTo(target.id === "home" ? 0 : Math.max(0, top - 80), {
            duration: target.id === "home" ? 1.2 : 1.1,
            easing: (t) => 1 - (1 - t) ** 3,
            force: true,
            onComplete: () => ScrollTrigger.update(),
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

      const interrupt = (event: KeyboardEvent) => {
        if (event.key === "Escape" && pending.current && tween.current)
          tween.current.progress(1);
      };
      const clearOnHistory = () => {
        tween.current?.kill();
        pending.current = null;
        window.clearTimeout(recovery.current);
        clearCurtain();
        if (location.pathname !== previous.current) return;
        const hash = location.hash;
        const anchor = hash && document.getElementById(hash.slice(1));
        const pin =
          anchor &&
          ScrollTrigger.getAll().find((trigger) => trigger.pin === anchor);
        const top = anchor
          ? pin
            ? pin.start
            : scrollY + anchor.getBoundingClientRect().top
          : 0;
        const position = Math.max(0, top - 80);
        if (scroller.current)
          scroller.current.scrollTo(position, { immediate: true, force: true });
        else window.scrollTo(0, position);
      };
      window.addEventListener("keydown", interrupt);
      window.addEventListener("popstate", clearOnHistory);
      return () => {
        ScrollTrigger.clearScrollMemory(previousRestoration);
        media.revert();
        window.removeEventListener("keydown", interrupt);
        window.removeEventListener("popstate", clearOnHistory);
        window.clearTimeout(recovery.current);
      };
    },
    { scope: root },
  );

  const navigate = contextSafe((href: string) => {
    const element = curtain.current;
    if (!element || new URL(href, location.href).pathname === pathname)
      return false;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const activeTheme = document.documentElement.dataset.theme;
    route.current = MOTION_PRESETS[isTheme(activeTheme) ? activeTheme : DEFAULT_THEME].route;
    if (pending.current) return true;
    tween.current?.kill();
    window.clearTimeout(recovery.current);
    pending.current = href;
    element.hidden = false;
    document.documentElement.classList.add("is-routing");

    const preset = route.current;
    tween.current = coverRoute(element, preset, reduce, href, () => {
      router.push(href, { scroll: false });
      // Start uncovering at the next paint even if the next route is still streaming.
      recovery.current = window.setTimeout(() => {
        recovery.current = undefined;
        if (!element.hidden) tween.current = revealRoute(element, preset, reduce, clearCurtain);
      }, 0);
    });
    return true;
  });

  useLayoutEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    const href = pending.current;
    pending.current = null;

    const hash = (href && new URL(href, location.href).hash) || location.hash;
    const target = hash && document.getElementById(hash.slice(1));
    const position = target
      ? Math.max(0, scrollY + target.getBoundingClientRect().top - 80)
      : 0;
    if (scroller.current) scroller.current.scrollTo(position, { immediate: true, force: true });
    else window.scrollTo(0, position);

    const element = curtain.current;
    if (!href || !element || element.hidden || !recovery.current) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    clearTimeout(recovery.current);
    recovery.current = undefined;
    // A slow route can already be uncovering when React commits the destination.
    if (!tween.current?.isActive())
      tween.current = revealRoute(element, route.current, reduce, clearCurtain);
  }, [pathname]);

  return (
    <ScrollContext.Provider value={scroller}>
      <TransitionContext.Provider value={navigate}>
        <div ref={root}>
          {children}
          <div
            ref={curtain}
            className="route-curtain"
            hidden
            aria-hidden="true"
          >
            {[0, 1, 2, 3, 4].map((column) => <span key={column} className="route-col" />)}
            <span className="route-line" />
          </div>
        </div>
      </TransitionContext.Provider>
    </ScrollContext.Provider>
  );
}
