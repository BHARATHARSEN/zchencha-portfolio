import gsap from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

gsap.registerPlugin(ScrambleTextPlugin);

export function scramble(
  elements: HTMLElement[],
  signal?: AbortSignal,
  duration = 0.6,
) {
  const content = elements.map((element) => element.innerHTML);
  const tween = gsap.to(elements, {
    scrambleText: {
      text: "{original}",
      chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/_",
    },
    duration,
    stagger: 0.02,
    onComplete: restore,
  });
  function restore() {
    elements.forEach((element, index) => {
      element.innerHTML = content[index];
    });
  }
  signal?.addEventListener(
    "abort",
    () => {
      tween.kill();
      restore();
    },
    { once: true },
  );
}
