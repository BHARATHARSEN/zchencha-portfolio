"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { Arrow } from "../ui/arrow";
import { Dialog } from "../ui/dialog";
import { Button } from "../ui/button";
import { imageAlt, site, videos, socials } from "@/data/site";

export function Reels() {
  const [selectedVideo, setSelectedVideo] = useState<
    (typeof videos)[number] | null
  >(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const active = selectedVideo !== null;
  const closeVideo = () => {
    setSelectedVideo(null);
    requestAnimationFrame(() =>
      lastTrigger.current?.focus({ preventScroll: true }),
    );
  };
  const openVideo = (video: (typeof videos)[number], target: HTMLElement) => {
    lastTrigger.current = target;
    setSelectedVideo(video);
  };
  const channel = socials[selectedVideo?.format === "Reel" ? 0 : 2];
  return (
    <section className="videos section-wipe" id="videos">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <div className="section-count">
              <span>02</span> Reels &amp; vlogs
            </div>
            <h2 data-reveal>
              {site.sections.videos.lead}
              <br />
              <span className="ghost">{site.sections.videos.title}</span>
            </h2>
          </div>
          <p>{site.sections.videos.description}</p>
        </div>
        <div className="video-stage">
          <span className="reel-progress">
            01 / {String(videos.length).padStart(2, "0")}
          </span>
          <div className="video-viewport">
            <div className="video-track">
              {videos.map((video, index) => (
                <button
                  className="video-card"
                  aria-haspopup="dialog"
                  key={video.id}
                  type="button"
                  onClick={(event) => openVideo(video, event.currentTarget)}
                >
                  <span
                    className={`video-thumb ${video.format === "Reel" ? "is-reel" : ""}`}
                  >
                    <Image
                      src={video.image}
                      alt={imageAlt(video.image)}
                      fill
                      sizes={
                        video.format === "Reel"
                          ? "(max-width: 1023px) 62vw, 270px"
                          : "(max-width: 1023px) 83vw, 640px"
                      }
                    />
                    <span className="poster-title" aria-hidden="true">
                      {video.title}
                    </span>
                    <span className="play-button" aria-hidden="true">
                      ▶
                    </span>
                    <span className="video-index">
                      {video.format} · {video.duration}
                    </span>
                  </span>
                  <span className="video-info">
                    <span>
                      <span className="eyebrow">
                        Sample video · 0{index + 1}
                      </span>
                      <span className="video-title">{video.title}</span>
                      <span className="video-description">
                        {video.description}
                      </span>
                    </span>
                    <span className="round-arrow" aria-hidden="true">
                      <Arrow diagonal />
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="social-links">
          <span>Sample channels</span>
          <a
            href={socials[2].href}
            aria-label="YouTube, @Whatsyourplanbro, opens in a new tab"
            target="_blank"
            rel="noopener noreferrer"
          >
            YouTube (sample) <Arrow diagonal />
          </a>
          <a
            href={socials[0].href}
            aria-label="Instagram, @godsecain, opens in a new tab"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram (sample) <Arrow diagonal />
          </a>
        </div>
      </div>
      <Dialog
        className="media-dialog"
        open={active}
        aria-labelledby="video-dialog-title"
        onClose={closeVideo}
      >
        <Button
          variant="plain"
          className="dialog-close"
          type="button"
          aria-label="Close video details"
          onClick={(event) => event.currentTarget.closest("dialog")?.close()}
        >
          Close <span aria-hidden="true">×</span>
        </Button>
        {selectedVideo && (
          <div className="dialog-content">
            <div className="dialog-image">
              <Image
                src={selectedVideo.image}
                alt={imageAlt(selectedVideo.image)}
                fill
                sizes="(max-width: 700px) 90vw, 55vw"
              />
            </div>
            <p className="eyebrow">
              {selectedVideo.format} · {selectedVideo.duration} · Sample video
            </p>
            <h2 id="video-dialog-title">{selectedVideo.title}</h2>
            <p>{selectedVideo.description}</p>
            <time dateTime={selectedVideo.date}>{selectedVideo.date}</time>
            <a
              className="button button-orange"
              href={channel.href}
              aria-label={`Watch on ${channel.label} (sample), ${channel.handle}, opens in a new tab`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch on {channel.label} (sample) <Arrow diagonal />
            </a>
          </div>
        )}
      </Dialog>
    </section>
  );
}
