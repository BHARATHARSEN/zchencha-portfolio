import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { relativePin, type VariantContext } from "./shared";

export function heroVariant({ select, all, desktop, pointer, options, preset, calm }: VariantContext) {
  const hero = select(".hero");
  const heroImage = select<HTMLImageElement>(".hero-image img");
  if (desktop) {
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
        panX((event.clientX / innerWidth - 0.5) * (calm ? 14.4 : 36));
        panY((event.clientY / innerHeight - 0.5) * (calm ? 14.4 : 36));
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
          x(dx * strength * (calm ? 0.4 : 1));
          y(dy * strength * (calm ? 0.4 : 1));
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
