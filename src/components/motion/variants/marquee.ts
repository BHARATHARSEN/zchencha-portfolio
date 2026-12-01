import gsap from "gsap";
import { site } from "@/data/site";
import type { VariantContext } from "./shared";

export function marqueeVariant({ select, options, preset, calm }: VariantContext) {
  const hero = select(".hero");
  const band = select(".marquee");
  const bandTrack = select(".marquee-track");
  const marquee = gsap.to(bandTrack, {
    xPercent: 25 * preset.marquee.dir,
    repeat: -1,
    ease: "none",
    duration: preset.marquee.seconds * (calm ? 1.5 : 1),
    paused: true,
  });
  const skew = gsap.quickTo(bandTrack, "skewX", {
    duration: 0.4,
    ease: "power2.out",
  });
  const speedReset = gsap
    .delayedCall(0.12, () => {
      skew(0);
      marquee.timeScale(1);
    })
    .pause();
  const cue = gsap.fromTo(
    ".hero-scroll-line",
    { scaleY: 0.2 },
    {
      scaleY: 1,
      duration: 1.4,
      yoyo: true,
      repeat: -1,
      ease: "power1.inOut",
      paused: true,
    },
  );
  const kicker = select(".kicker-format");
  const rotate = gsap.timeline({ paused: true, repeat: -1 });
  rotate
    .fromTo(
      kicker,
      { yPercent: 0 },
      { yPercent: -110, duration: 0.55, ease: "power3.inOut" },
      2.2,
    )
    .set(kicker, { textContent: site.heroKicker[1], yPercent: 110 })
    .to(kicker, { yPercent: 0, duration: 0.55, ease: "power3.inOut" })
    .to(
      kicker,
      { yPercent: -110, duration: 0.55, ease: "power3.inOut" },
      4.4,
    )
    .set(kicker, { textContent: site.heroKicker[0], yPercent: 110 })
    .to(kicker, { yPercent: 0, duration: 0.55, ease: "power3.inOut" });
  const states = new Map<Element, boolean>();
  const updateLoops = () => {
    marquee.paused(document.hidden || !states.get(band));
    cue.paused(calm || document.hidden || !states.get(hero));
    rotate.paused(calm || document.hidden || !states.get(hero));
  };
  const live = new IntersectionObserver((entries) => {
    for (const entry of entries)
      states.set(entry.target, entry.isIntersecting);
    updateLoops();
  });
  live.observe(band);
  live.observe(hero);
  document.addEventListener("visibilitychange", updateLoops, options);
  return { states, skew, marquee, speedReset, live };
}
