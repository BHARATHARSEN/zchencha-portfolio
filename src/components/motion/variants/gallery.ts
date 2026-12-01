import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { relativePin, type VariantContext } from "./shared";

export function galleryVariant({ select, all, desktop, preset, calm }: VariantContext) {
  const gallery = select(".gallery-stage");
  const galleryGrid = select(".gallery-grid");
  const galleryItems = all(".gallery-item");
  if (desktop) {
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
  }
}
