import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { relativePin, type VariantContext } from "./shared";

export function aboutVariant({ select, desktop, preset, calm }: VariantContext) {
  const about = select(".about");
  if (preset.aboutWords !== "fade") {
    const copy = select(".about-copy .body-copy");
    const factor = calm ? .4 : 1;
    const split = SplitText.create(copy, {
      type: calm || !["ink", "highlight"].includes(preset.aboutWords) ? "lines" : "words",
      mask: preset.aboutWords === "mask-up" ? "lines" : undefined,
      wordsClass: "about-word",
      tag: "span",
      autoSplit: true,
      onSplit: ({ lines, words }) => {
        const ink = preset.aboutWords === "ink" || preset.aboutWords === "highlight";
        const timeline = gsap.timeline({ scrollTrigger: desktop
          ? { trigger: about, ...relativePin(preset.aboutPinEnd, 3) }
          : { trigger: copy, start: "top 75%" } });
        timeline.fromTo(words.length ? words : lines, {
          opacity: ink ? .52 : 0,
          y: ink ? 0 : 12 * factor,
        }, { opacity: 1, y: 0, stagger: preset.dur.stagger, ease: preset.ease.out, duration: .9 }, 0);
        if (desktop) timeline.fromTo(".about-photo img", {
          y: preset.aboutWords === "mask-up" ? -20 * factor : 0,
          scale: preset.aboutWords === "blur-in" ? 1 + .04 * factor : 1,
        }, { y: preset.aboutWords === "mask-up" ? 20 * factor : 0, scale: 1, ease: "none" }, 0);
        return timeline;
      },
    });
    return () => split.revert();
  }
  const words = SplitText.create(select(".about-copy .body-copy"), {
    type: calm ? "lines" : "words",
    wordsClass: "about-word",
    tag: "span",
  });
  if (desktop) {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: about,
          ...relativePin(preset.aboutPinEnd, 3),
        },
      })
      .fromTo(
        calm ? words.lines : words.words,
        { opacity: 0.15 },
        { opacity: 1, stagger: 0.04, duration: 0.3, ease: "none" },
        0,
      )
      .fromTo(
        ".about-photo img",
        { yPercent: calm ? -4 : -10, scale: 1.23 },
        { yPercent: calm ? 4 : 10, scale: 1.23, duration: 2.3, ease: "none" },
        0,
      );
  } else {
    gsap.fromTo(
      calm ? words.lines : words.words,
      { opacity: 0.5 },
      {
        opacity: 1,
        duration: 0.9,
        stagger: 0.02,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: about,
          start: "top 75%",
        },
      },
    );
  }
  return () => words.revert();
}
