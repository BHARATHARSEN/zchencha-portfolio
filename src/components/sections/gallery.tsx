"use client";
import { useRef, useState } from "react";
import { ThemeImage } from "@/data/theme-image";
import type { ImageSlot } from "@/data/theme-images";
import { Dialog } from "../ui/dialog";
import { Button } from "../ui/button";
import { site } from "@/data/site";

export function Gallery() {
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const closeGallery = () => {
    setGalleryIndex(null);
    requestAnimationFrame(() =>
      lastTrigger.current?.focus({ preventScroll: true }),
    );
  };
  return (
    <section className="gallery section-wipe" id="gallery">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <div className="section-count">
              <span>04</span> Gallery
            </div>
            <h2 data-reveal>
              {site.sections.gallery.lead}
              <br />
              <span className="ghost">{site.sections.gallery.title}</span>
            </h2>
          </div>
          <p>{site.sections.gallery.description}</p>
        </div>
        <div className="gallery-stage">
          <div className="gallery-grid">
            {site.images.gallery.map((image, index) => (
              <button
                className={`gallery-item ${image.shape}`}
                type="button"
                aria-haspopup="dialog"
                key={image.src + index}
                aria-label={`Open image ${index + 1}: ${image.alt}`}
                onClick={(event) => {
                  lastTrigger.current = event.currentTarget;
                  setGalleryIndex(index);
                }}
              >
                <ThemeImage
                  slot={`gallery-${index + 1}` as ImageSlot}
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 700px) 90vw, 45vw"
                />
                <span className="gallery-caption" aria-hidden="true">
                  {image.alt}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <Dialog
        className="lightbox-dialog"
        open={galleryIndex !== null}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            const step = event.key === "ArrowRight" ? 1 : -1;
            setGalleryIndex(
              (index) =>
                ((index ?? 0) + step + site.images.gallery.length) %
                site.images.gallery.length,
            );
          }
        }}
        aria-label="Gallery image viewer"
        onClose={closeGallery}
      >
        <Button
          variant="plain"
          className="dialog-close"
          type="button"
          aria-label="Close gallery"
          onClick={(event) => event.currentTarget.closest("dialog")?.close()}
        >
          Close <span aria-hidden="true">×</span>
        </Button>
        <button
          className="lightbox-arrow previous"
          type="button"
          aria-label="Previous image"
          onClick={() =>
            setGalleryIndex((index) =>
              index === null
                ? null
                : (index + site.images.gallery.length - 1) %
                  site.images.gallery.length,
            )
          }
        >
          ←
        </button>
        {galleryIndex !== null && (
          <ThemeImage
            className="lightbox-image"
            slot={`gallery-${galleryIndex + 1}` as ImageSlot}
            src={site.images.gallery[galleryIndex].src}
            alt={site.images.gallery[galleryIndex].alt}
            fill
            sizes="90vw"
          />
        )}
        <button
          className="lightbox-arrow next"
          type="button"
          aria-label="Next image"
          onClick={() =>
            setGalleryIndex((index) =>
              index === null ? null : (index + 1) % site.images.gallery.length,
            )
          }
        >
          →
        </button>
      </Dialog>
    </section>
  );
}
