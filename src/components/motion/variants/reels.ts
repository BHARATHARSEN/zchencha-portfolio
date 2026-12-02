import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { videos } from "@/data/site";
import { relativePin, type VariantContext } from "./shared";

export function reelsVariant({
  select,
  all,
  desktop,
  options,
  calm,
  preset,
  alternate,
}: VariantContext) {
  const stage = select(".video-stage");
  const viewport = select(".video-viewport");
  const track = select(".video-track");
  const reelProgress = select(".reel-progress");
  if (desktop) {
    const cards = all(".video-card");
    const updateCards = alternate?.prepareReels(cards, calm, preset);
    const travel = () => Math.max(1, track.scrollWidth - viewport.clientWidth);
    const rail = gsap.to(track, {
      x: () => -travel(),
      ease: "none",
      scrollTrigger: {
        trigger: stage,
        ...relativePin("+=1", 2),
        anticipatePin: 1,
        end: () => "+=" + travel(),
        ...(preset.work === "invert-row" && {
          snap: {
            snapTo: 1 / Math.max(1, cards.length - 1),
            duration: 0.25,
            ease: "power4.out",
          },
        }),
        onUpdate: (self) => {
          const customProgress = updateCards?.update(self.progress);
          if (customProgress !== undefined) {
            reelProgress.textContent = customProgress;
            return;
          }
          const count = String(videos.length).padStart(2, "0");
          reelProgress.textContent =
            (preset.reels.progress === "frames" ? "FR " : "") +
            String(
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
    return updateCards?.cleanup;
  }
}
