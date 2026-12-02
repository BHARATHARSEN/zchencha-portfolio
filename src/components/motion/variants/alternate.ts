import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { relativePin, type VariantContext } from "./shared";
import { coverRoute, revealRoute } from "./route";
import { MOTION_PRESETS, registerThemeEases } from "@/themes/presets";

export { coverRoute, revealRoute, MOTION_PRESETS };
registerThemeEases();

export function alternateHero({
  select,
  desktop,
  preset,
  calm,
}: VariantContext) {
  const hero = select(".hero");
  const factor = calm ? 0.4 : 1;
  let leak: HTMLElement | undefined;
  const rgb: HTMLElement[] = [];
  if (desktop && preset.hero === "glitch-in") {
    const photo = select(".hero-image");
    const src =
      select<HTMLImageElement>(".hero-image img").currentSrc ||
      select<HTMLImageElement>(".hero-image img").src;
    for (const color of ["--orange", "--accent-2"]) {
      const layer = document.createElement("span");
      layer.className = "hero-rgb";
      layer.setAttribute("aria-hidden", "true");
      layer.style.setProperty("--glitch-tint", `var(${color})`);
      layer.style.setProperty("--glitch-src", `url(${JSON.stringify(src)})`);
      photo.append(layer);
      rgb.push(layer);
    }
  }
  if (desktop) {
    const moveGlitch = rgb.map((layer) =>
      gsap.quickTo(layer, "x", { duration: 0.3 }),
    );
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        ...relativePin(preset.heroPinEnd, 4),
        onUpdate: moveGlitch.length
          ? (trigger) => {
              const offset =
                gsap.utils.clamp(-6, 6, trigger.getVelocity() / 250) * factor;
              moveGlitch[0](offset);
              moveGlitch[1](-offset);
            }
          : undefined,
      },
    });
    if (preset.hero === "split-gate") {
      tl.fromTo(
        ".hero-visual",
        { clipPath: `inset(${8 * factor}%)` },
        { clipPath: "inset(0%)" },
        0,
      )
        .fromTo(".hero-image", { scale: 1 + 0.12 * factor }, { scale: 1 }, 0)
        .to(".hero-title", { y: () => -0.12 * innerHeight * factor }, 0);
    } else if (preset.hero === "slab-drop") {
      tl.fromTo(
        ".hero-image img",
        { yPercent: -6 * factor, scale: 1.15 },
        { yPercent: 6 * factor, ease: "steps(3)" },
      );
    } else {
      if (preset.hero === "film-gate") {
        leak = document.createElement("span");
        leak.className = "film-leak";
        leak.setAttribute("aria-hidden", "true");
        select(".hero-visual").append(leak);
        tl.fromTo(
          leak,
          { xPercent: -40 * factor, opacity: 0 },
          {
            xPercent: 140 * factor,
            opacity: 0.35,
            duration: 1,
            ease: "sine.inOut",
          },
          0,
        ).to(leak, { opacity: 0, duration: 0.5 }, 0.5);
      }
      if (preset.hero === "bloom") {
        tl.fromTo(
          ".hero-visual",
          { clipPath: "inset(0 round 28px)" },
          { clipPath: "inset(0 round 0px)", ease: "none" },
          0,
        );
      }
      const start =
        preset.hero === "film-gate"
          ? -0.14
          : preset.hero === "bloom"
            ? -0.08
            : 0;
      tl.fromTo(
        ".hero-image",
        { scale: 1 + start * factor },
        {
          scale: preset.hero === "glitch-in" ? 1 + 0.06 * factor : 1,
          ease: "none",
        },
        0,
      );
    }
  }
  return () => {
    leak?.remove();
    rgb.forEach((layer) => layer.remove());
  };
}

export function alternateEntrance({
  all,
  preset,
  calm,
  options,
}: VariantContext) {
  const titles = all(".hero-title-line");
  if (preset.hero === "glitch-in" && !calm) {
    void import("./neon-scramble").then(({ scramble }) => {
      if (!options.signal?.aborted) scramble(titles, options.signal);
    });
  } else {
    const from =
      preset.hero === "slab-drop" ? -110 : preset.hero === "bloom" ? 40 : 16;
    gsap.fromTo(
      titles,
      { y: from * (calm ? 0.4 : 1), opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: preset.hero === "slab-drop" ? 0.55 : 1.1,
        stagger: preset.dur.stagger,
        ease: preset.ease.out,
      },
    );
  }
}

export function alternateAbout({
  select,
  desktop,
  preset,
  calm,
  options,
}: VariantContext) {
  const about = select(".about");
  const copy = select(".about-copy .body-copy");
  const factor = calm ? 0.4 : 1;
  let scrambled = false;
  const split = SplitText.create(copy, {
    type:
      calm || !["ink", "highlight"].includes(preset.aboutWords)
        ? "lines"
        : "words",
    mask: preset.aboutWords === "mask-up" ? "lines" : undefined,
    wordsClass: "about-word",
    tag: "span",
    autoSplit: true,
    onSplit: ({ lines, words }) => {
      const ink =
        preset.aboutWords === "ink" || preset.aboutWords === "highlight";
      const timeline = gsap.timeline({
        scrollTrigger: {
          ...(desktop
            ? { trigger: about, ...relativePin(preset.aboutPinEnd, 3) }
            : { trigger: copy, start: "top 75%" }),
          onEnter:
            preset.aboutWords === "scramble" && !calm
              ? () => {
                  if (scrambled) return;
                  scrambled = true;
                  void import("./neon-scramble").then(({ scramble }) => {
                    if (!options.signal?.aborted)
                      scramble(lines as HTMLElement[], options.signal, 0.4);
                  });
                }
              : undefined,
        },
      });
      if (preset.aboutWords === "highlight" && !calm) {
        const highlights = words.map((word) => {
          const highlight = document.createElement("span");
          highlight.className = "about-highlight";
          highlight.setAttribute("aria-hidden", "true");
          word.append(highlight);
          return highlight;
        });
        timeline.fromTo(
          highlights,
          { scaleX: 0 },
          { scaleX: 1, stagger: 0.045, ease: "none" },
          0,
        );
      }
      timeline.fromTo(
        words.length ? words : lines,
        {
          opacity: ink ? 0.74 : 0,
          y: ink ? 0 : 12 * factor,
        },
        {
          opacity: 1,
          y: 0,
          stagger: preset.dur.stagger,
          ease: preset.ease.out,
          duration: 0.9,
        },
        0,
      );
      if (desktop)
        timeline.fromTo(
          ".about-photo img",
          {
            y: preset.aboutWords === "mask-up" ? -20 * factor : 0,
            scale: preset.aboutWords === "blur-in" ? 1 + 0.04 * factor : 1,
          },
          {
            y: preset.aboutWords === "mask-up" ? 20 * factor : 0,
            scale: 1,
            ease: "none",
          },
          0,
        );
      return timeline;
    },
  });
  return () => split.revert();
}

export function prepareReels(
  cards: HTMLElement[],
  calm: boolean,
  preset: VariantContext["preset"],
) {
  gsap.set(cards, { scale: 1, rotationY: 0, opacity: 1 });
  const setters = cards.map((card) => ({
    scale: gsap.quickSetter(card, "scale"),
    tilt: gsap.quickSetter(card, "rotationY", "deg"),
    opacity: gsap.quickSetter(card, "opacity"),
  }));
  const update = (progress: number) => {
    const position = progress * (cards.length - 1);
    const nearest = Math.round(position);
    setters.forEach(({ scale, tilt, opacity }, index) => {
      const distance = gsap.utils.clamp(-1, 1, position - index);
      const amount = Math.abs(distance);
      scale(1 - (1 - preset.reels.cardScale[0]) * amount * (calm ? 0.4 : 1));
      tilt(distance * preset.reels.cardTilt * (calm ? 0.4 : 1));
      opacity(preset.hero === "bloom" ? 1 - 0.4 * amount : 1);
      if (preset.hero === "glitch-in")
        cards[index].toggleAttribute("data-active", index === nearest);
    });
    if (preset.work === "invert-row") {
      return `${Math.round(progress * 100)}%`;
    }
    if (preset.reels.progress === "segments") {
      return "━".repeat(nearest + 1) + "┄".repeat(cards.length - nearest - 1);
    }
  };
  return {
    update,
    cleanup: () => cards.forEach((card) => card.removeAttribute("data-active")),
  };
}
