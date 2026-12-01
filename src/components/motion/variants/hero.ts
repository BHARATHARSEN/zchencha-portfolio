import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { relativePin, type VariantContext } from "./shared";

export function heroVariant({ select, all, desktop, pointer, options, preset, calm }: VariantContext) {
  const hero = select(".hero");
  const heroImage = select<HTMLImageElement>(".hero-image img");
  const factor = calm ? .4 : 1;
  if (desktop && preset.hero !== "expand") {
    const tl = gsap.timeline({ scrollTrigger: { trigger: hero, ...relativePin(preset.heroPinEnd, 4) } });
    if (preset.hero === "split-gate") {
      tl.fromTo(".hero-visual", { clipPath: `inset(${8 * factor}%)` }, { clipPath: "inset(0%)" }, 0)
        .fromTo(".hero-image", { scale: 1 + .12 * factor }, { scale: 1 }, 0)
        .to(".hero-title", { y: () => -.12 * innerHeight * factor }, 0);
    } else if (preset.hero === "slab-drop") {
      tl.fromTo(".hero-image", { yPercent: -6 * factor }, { yPercent: 6 * factor, ease: "steps(3)" });
    } else {
      const start = preset.hero === "film-gate" ? -.14 : preset.hero === "bloom" ? -.08 : 0;
      tl.fromTo(".hero-image", { scale: 1 + start * factor }, {
        scale: preset.hero === "glitch-in" ? 1 + .06 * factor : 1, ease: "none",
      });
    }
  }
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

export function enterHeroVariant({ select, all, desktop, calm, preset, options }: VariantContext) {
  if (scrollY >= innerHeight || location.hash) return;
  if (preset.hero !== "expand") {
    const titles = all(".hero-title-line");
    if (preset.hero === "glitch-in" && !calm) {
      void import("./neon-scramble").then(({ scramble }) => {
        if (!options.signal?.aborted) scramble(titles, options.signal);
      });
    } else {
      const from = preset.hero === "slab-drop" ? -110 : preset.hero === "bloom" ? 40 : 16;
      gsap.fromTo(titles, { y: from * (calm ? .4 : 1), opacity: 0 }, {
        y: 0, opacity: 1, duration: preset.hero === "slab-drop" ? .55 : 1.1,
        stagger: preset.dur.stagger, ease: preset.ease.out,
      });
    }
    return;
  }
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
