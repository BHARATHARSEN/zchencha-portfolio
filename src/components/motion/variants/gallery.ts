import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { relativePin, type VariantContext } from "./shared";

gsap.registerPlugin(Flip);

export function galleryVariant({
  select,
  all,
  desktop,
  preset,
  calm,
}: VariantContext) {
  const gallery = select(".gallery-stage");
  const galleryGrid = select(".gallery-grid");
  const galleryItems = all(".gallery-item");
  if (desktop) {
    const custom = preset.hero !== "expand" || calm;
    if (custom) {
      const distance = preset.gallery.scatter * (calm ? 0.4 : 1);
      const angle = preset.gallery.rotateMax * (calm ? 0.4 : 1);
      galleryItems.forEach((item, index) => {
        item.style.setProperty(
          "--scatter-x",
          `${[100, 8, -100, -8][index] * distance}%`,
        );
        item.style.setProperty(
          "--scatter-y",
          `${[6, 35, 2, -35][index] * distance}%`,
        );
        item.style.setProperty(
          "--scatter-angle",
          `${[-1, 0.55, 0.78, -0.44][index] * angle}deg`,
        );
      });
    }
    galleryGrid.classList.add("gallery-scattered");
    const initial = Flip.getState(galleryItems);
    galleryGrid.classList.remove("gallery-scattered");
    const flip = Flip.from(initial, {
      absolute: true,
      scale: true,
      duration: 1,
      ease: preset.gallery.ease,
      stagger: preset.gallery.stagger,
    });
    gsap
      .timeline({
        scrollTrigger: {
          trigger: gallery,
          ...relativePin(preset.galleryPinEnd, 1),
        },
      })
      .add(flip, 0)
      .fromTo(
        ".gallery-caption",
        { opacity: 0, y: calm ? 6.4 : 16 },
        { opacity: 1, y: 0, duration: 0.5, ease: "none" },
        0.5,
      );
    return () => {
      if (!custom) return;
      for (const item of galleryItems) {
        item.style.removeProperty("--scatter-x");
        item.style.removeProperty("--scatter-y");
        item.style.removeProperty("--scatter-angle");
      }
    };
  }
}
