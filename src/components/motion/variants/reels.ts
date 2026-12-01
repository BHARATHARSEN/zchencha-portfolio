import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { videos } from "@/data/site";
import { relativePin, type VariantContext } from "./shared";

export function reelsVariant({ select, all, desktop, options, calm, preset }: VariantContext) {
  const stage = select(".video-stage");
  const viewport = select(".video-viewport");
  const track = select(".video-track");
  const reelProgress = select(".reel-progress");
  if (desktop) {
    const cards = all(".video-card");
    const setters = preset.hero === "expand" ? [] : cards.map((card) => ({
      scale: gsap.quickSetter(card, "scale"),
      tilt: gsap.quickSetter(card, "rotationY", "deg"),
      opacity: gsap.quickSetter(card, "opacity"),
    }));
    const travel = () =>
      Math.max(1, track.scrollWidth - viewport.clientWidth);
    const rail = gsap.to(track, {
      x: () => -travel(),
      ease: "none",
      scrollTrigger: {
        trigger: stage,
        ...relativePin("+=1", 2),
        anticipatePin: 1,
        end: () => "+=" + travel(),
        ...(preset.work === "invert-row" && {
          snap: { snapTo: 1 / Math.max(1, cards.length - 1), duration: .25, ease: "power4.out" },
        }),
        onUpdate: (self) => {
          const position = self.progress * (cards.length - 1);
          const nearest = Math.round(position);
          setters.forEach(({ scale, tilt, opacity }, index) => {
            const distance = gsap.utils.clamp(-1, 1, position - index);
            const amount = Math.abs(distance);
            scale(1 - (1 - preset.reels.cardScale[0]) * amount * (calm ? .4 : 1));
            tilt(distance * preset.reels.cardTilt * (calm ? .4 : 1));
            opacity(preset.hero === "bloom" ? 1 - .4 * amount : 1);
            if (preset.hero === "glitch-in") cards[index].toggleAttribute("data-active", index === nearest);
          });
          const count = String(videos.length).padStart(2, "0");
          if (preset.work === "invert-row") {
            reelProgress.textContent = `${Math.round(self.progress * 100)}%`;
            return;
          }
          if (preset.reels.progress === "segments") {
            reelProgress.textContent = "━".repeat(nearest + 1) + "┄".repeat(cards.length - nearest - 1);
            return;
          }
          reelProgress.textContent =
            (preset.reels.progress === "frames" ? "FR " : "") + String(
              1 + Math.round(self.progress * (videos.length - 1)),
            ).padStart(2, "0") +
            (preset.reels.progress === "frames" ? "/" : " / ") +
            count;
        },
      },
    });
    for (const card of cards) {
      card.addEventListener(
        "focus",
        () => {
          const pin = rail.scrollTrigger;
          if (!pin || !card.matches(":focus-visible")) return;
          const distance = gsap.utils.clamp(
            0,
            travel(),
            card.offsetLeft - track.offsetLeft,
          );
          window.scrollTo(
            0,
            pin.start + (distance / travel()) * (pin.end - pin.start),
          );
          ScrollTrigger.update();
          rail.progress(distance / travel());
        },
        options,
      );
      gsap.fromTo(
        card.querySelector("img"),
        { xPercent: calm ? -1.2 : -3, scale: 1.08 },
        {
          xPercent: calm ? 1.2 : 3,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            containerAnimation: rail,
            start: "left right",
            end: "right left",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        },
      );
    }
  }
}
