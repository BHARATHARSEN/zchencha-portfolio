import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { relativePin, type VariantContext } from "./shared";

export function heroVariant({ select, desktop, preset, calm }: VariantContext) {
  const hero = select(".hero");
  if (desktop && preset.hero === "expand") {
    const heroTimeline = gsap.timeline({
      scrollTrigger: { trigger: hero, ...relativePin(preset.heroPinEnd, 4) },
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
        { xPercent: calm ? 9.6 : 24, scale: calm ? 0.952 : 0.88 },
        { xPercent: 0, scale: 1, ease: "none", duration: 1 },
        0,
      )
      .fromTo(
        ".hero-title",
        { scale: 1, yPercent: 0, opacity: 1 },
        {
          scale: calm ? 0.888 : 0.72,
          yPercent: calm ? -11.2 : -28,
          opacity: 0,
          ease: "none",
          duration: 1,
        },
        0,
      );
  }
}

export function enterHeroVariant({ select, desktop, calm }: VariantContext) {
  if (scrollY >= innerHeight || location.hash) return;
  if (desktop && !calm) {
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
      { y: calm ? 11.2 : 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
    );
  }
}
