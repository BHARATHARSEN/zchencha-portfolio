import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { relativePin, type VariantContext } from "./shared";

export function aboutVariant({
  select,
  desktop,
  preset,
  calm,
}: VariantContext) {
  const about = select(".about");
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
