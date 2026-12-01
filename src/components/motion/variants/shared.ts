import type { ScrollTrigger } from "gsap/ScrollTrigger";

export const relativePin = (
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
 
export type VariantContext = {
  page: HTMLElement;
  select: <T extends HTMLElement = HTMLElement>(selector: string) => T;
  all: <T extends HTMLElement = HTMLElement>(selector: string) => T[];
  desktop: boolean;
  pointer: boolean;
  options: AddEventListenerOptions;
};
