"use client";

import { SocialLinks } from "./ui/socials";
import { Hero } from "./sections/hero";
import { Footer } from "./layout/footer";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useHomeMotion } from "./motion/director";
import { useScroller } from "./motion/provider";
import { projects, site, videos } from "@/data/site";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <span aria-hidden="true" className="arrow">
      {diagonal ? "↗" : "→"}
    </span>
  );
}

export function Portfolio() {
  const [selectedVideo, setSelectedVideo] = useState<
    (typeof videos)[number] | null
  >(null);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState("");
  const root = useRef<HTMLDivElement>(null);
  useHomeMotion({ root });
  const scroller = useScroller();
  const videoDialog = useRef<HTMLDialogElement>(null);
  const galleryDialog = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const update = () =>
      setLocalTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "America/New_York",
          hour: "numeric",
          minute: "2-digit",
          timeZoneName: "short",
        }).format(new Date()),
      );
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const dialog = videoDialog.current;
    if (!dialog) return;
    if (selectedVideo && !dialog.open) dialog.showModal();
    if (!selectedVideo && dialog.open) dialog.close();
  }, [selectedVideo]);

  useEffect(() => {
    const dialog = galleryDialog.current;
    if (!dialog) return;
    if (galleryIndex !== null && !dialog.open) dialog.showModal();
    if (galleryIndex === null && dialog.open) dialog.close();
  }, [galleryIndex]);

  useEffect(() => {
    if (!menuOpen) return;
    const lenis = scroller.current;
    lenis?.stop();
    document.body.classList.add("menu-open");
    const first = document.querySelector<HTMLElement>(".mobile-menu a");
    first?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
      if (event.key === "Tab") {
        const focusable = [
          ...document.querySelectorAll<HTMLElement>(
            ".mobile-menu a, .mobile-menu button",
          ),
        ];
        if (event.shiftKey && document.activeElement === focusable[0]) {
          event.preventDefault();
          focusable.at(-1)?.focus();
        }
        if (!event.shiftKey && document.activeElement === focusable.at(-1)) {
          event.preventDefault();
          focusable[0]?.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      lenis?.start();
      document.body.classList.remove("menu-open");
      document.removeEventListener("keydown", handleKey);
      document
        .querySelector<HTMLButtonElement>(".menu-toggle")
        ?.focus({ preventScroll: true });
    };
  }, [menuOpen, scroller]);

  const openVideo = (video: (typeof videos)[number], target: HTMLElement) => {
    lastTrigger.current = target;
    setSelectedVideo(video);
  };
  const closeVideo = () => {
    setSelectedVideo(null);
    requestAnimationFrame(() => lastTrigger.current?.focus());
  };
  const closeGallery = () => {
    setGalleryIndex(null);
    requestAnimationFrame(() => lastTrigger.current?.focus());
  };
  const copyEmail = async () => {
    await navigator.clipboard.writeText(site.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };
  const navLinks = [
    ["About", "#about"],
    ["Reels", "#videos"],
    ["Work", "#projects"],
    ["Gallery", "#gallery"],
    ["Contact", "#contact"],
  ];

  return (
    <div ref={root}>
      <div className="intro-curtain" hidden aria-hidden="true">
        <strong>zchencha</strong>
        <output>0</output>
      </div>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="topbar">
        <div className="wrap nav-inner">
          <a className="wordmark" href="#home" aria-label="zc. — zchencha home">
            zc<span>.</span>
          </a>
          <nav aria-label="Main navigation">
            {navLinks.map(([label, href]) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <div className="nav-social">
            <SocialLinks />
          </div>
          <a className="nav-contact magnetic" data-magnetic href="#contact">
            Let’s talk <Arrow diagonal />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
        <div
          className={`mobile-menu${menuOpen ? " is-open" : ""}`}
          id="mobile-menu"
          inert={!menuOpen}
          aria-hidden={!menuOpen}
        >
          <nav aria-label="Mobile navigation">
            {navLinks.map(([label, href]) => (
              <a
                key={label}
                href={href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <a
            className="button button-orange"
            href="#contact"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            Let’s talk <Arrow diagonal />
          </a>
          <SocialLinks />
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <Hero localTime={localTime} />

        <div
          className="marquee"
          role="group"
          aria-label="Instagram Reels, YouTube Vlogs, Stories in motion"
        >
          <div className="marquee-track" aria-hidden="true">
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i}>
                Instagram Reels <i>✳</i> YouTube Vlogs <i>✳</i> Stories in
                motion <i>✳</i>
              </span>
            ))}
          </div>
        </div>

        <section className="about section-wipe" id="about">
          <div className="wrap about-layout">
            <div className="section-count">
              <span>01</span> About
            </div>
            <div className="about-copy">
              <h2>
                Everyday life,
                <br />
                <span className="ghost">a little closer.</span>
              </h2>
              <p className="body-copy">{site.bio}</p>

              <a
                className="underline-link"
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram · godsecain <Arrow diagonal />
              </a>
              <div
                className="sample-stats"
                role="group"
                aria-label="Illustrative sample figures"
              >
                {site.stats.map((stat) => (
                  <div key={stat.label}>
                    <strong>
                      <span className="stat-value" data-value={stat.value}>
                        {stat.value}
                      </span>
                      {stat.suffix}
                    </strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <figure className="about-photo">
              <Image
                src={site.images.about}
                alt="A quiet workday beside a window"
                fill
                sizes="(max-width: 700px) 85vw, 27vw"
              />
            </figure>
          </div>
        </section>

        <section className="videos section-wipe" id="videos">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <div className="section-count">
                  <span>02</span> Reels &amp; vlogs
                </div>
                <h2>
                  Stories to
                  <br />
                  <span className="ghost">come back to.</span>
                </h2>
              </div>
              <p>
                Small windows into the days, ideas, and details worth sharing.
              </p>
            </div>
            <div className="video-stage">
              <span className="reel-progress">01 / 05</span>
              <div className="video-viewport">
                <div className="video-track">
                  {videos.map((video, index) => (
                    <button
                      className="video-card"
                      key={video.id}
                      type="button"
                      onClick={(event) => openVideo(video, event.currentTarget)}
                    >
                      <span
                        className={`video-thumb ${video.format === "Reel" ? "is-reel" : ""}`}
                      >
                        <Image
                          src={video.image}
                          alt={video.title + " poster"}
                          fill
                          sizes="(max-width: 700px) 85vw, 31vw"
                        />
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
                            {video.date} · 0{index + 1}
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
                href={site.youtubeChannel}
                target="_blank"
                rel="noopener noreferrer"
              >
                YouTube (sample) <Arrow diagonal />
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram (sample) <Arrow diagonal />
              </a>
            </div>
          </div>
        </section>

        <section className="projects section-wipe" id="projects">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <div className="section-count">
                  <span>03</span> Selected work
                </div>
                <h2>
                  Ideas made
                  <br />
                  <span className="ghost">into something.</span>
                </h2>
              </div>
              <p>Sample projects, experiments, and work in progress.</p>
            </div>
            <div className="project-list">
              {projects.map((project, index) => (
                <a
                  className="project-row"
                  key={project.slug}
                  href={project.href}
                >
                  <span className="project-number">0{index + 1}</span>
                  <span className="project-name">{project.name}</span>
                  <span className="project-description">
                    {project.description}
                  </span>
                  <span className="project-arrow">
                    <Arrow diagonal />
                  </span>
                  <Image
                    className="project-preview"
                    src={project.image}
                    alt={project.name + " still"}
                    width={320}
                    height={220}
                    sizes="320px"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="gallery section-wipe" id="gallery">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <div className="section-count">
                  <span>04</span> Gallery
                </div>
                <h2>
                  Collected
                  <br />
                  <span className="ghost">along the way.</span>
                </h2>
              </div>
              <p>Scenes and fragments from a sample visual world.</p>
            </div>
            <div className="gallery-stage">
              <div className="gallery-grid">
                {site.images.gallery.map((image, index) => (
                  <button
                    className={`gallery-item ${image.shape}`}
                    type="button"
                    key={image.src + index}
                    aria-label={`Open image ${index + 1}: ${image.alt}`}
                    onClick={(event) => {
                      lastTrigger.current = event.currentTarget;
                      setGalleryIndex(index);
                    }}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 700px) 90vw, 45vw"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="contact section-wipe" id="contact">
          <div className="wrap contact-layout">
            <div className="section-count">
              <span>05</span> Contact
            </div>
            <div className="contact-copy">
              <h2>
                Let’s make
                <br />
                <span className="ghost ghost-orange">a good story.</span>
              </h2>
              <p>
                For sample collaborations, conversations, or a simple hello.
              </p>
              <div className="contact-actions">
                <a
                  className="button button-orange magnetic"
                  data-magnetic
                  href={`mailto:${site.email}`}
                >
                  Say hello <Arrow diagonal />
                </a>
                <button
                  className="button button-quiet"
                  type="button"
                  onClick={copyEmail}
                >
                  Copy email
                </button>
              </div>
              <p className="sample-notice">
                Sample contact details · replace before launch
              </p>
            </div>
            <div className="contact-aside">
              <span className="asterisk" aria-hidden="true">
                ✳
              </span>
              <p>
                Instagram Reels
                <br />
                and YouTube vlogs.
              </p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <p className="local-time">New York · {localTime}</p>
            </div>
          </div>
        </section>
        <section id="socials" className="wrap socials">
          <h2>Socials</h2>
          <SocialLinks labels />
        </section>
        <div className="toast" role="status" aria-live="polite">
          {copied ? "Copied sample email address" : ""}
        </div>
      </main>

      <Footer />

      <dialog
        className="media-dialog"
        ref={videoDialog}
        aria-labelledby="video-dialog-title"
        onClose={closeVideo}
      >
        <button
          className="dialog-close"
          type="button"
          aria-label="Close video details"
          onClick={closeVideo}
        >
          Close <span aria-hidden="true">×</span>
        </button>
        {selectedVideo && (
          <div className="dialog-content">
            <div className="dialog-image">
              <Image
                src={selectedVideo.image}
                alt={selectedVideo.title + " poster"}
                fill
                sizes="(max-width: 700px) 90vw, 55vw"
              />
            </div>
            <p className="eyebrow">
              {selectedVideo.format} · {selectedVideo.duration} · Sample
            </p>
            <h2 id="video-dialog-title">{selectedVideo.title}</h2>
            <p>{selectedVideo.description}</p>
            <a
              className="button button-orange"
              href={
                selectedVideo.format === "Reel" ? site.instagram : site.youtube
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              View sample channel <Arrow diagonal />
            </a>
          </div>
        )}
      </dialog>

      <dialog
        className="lightbox-dialog"
        ref={galleryDialog}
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
        <button
          className="dialog-close"
          type="button"
          aria-label="Close gallery"
          onClick={closeGallery}
        >
          Close <span aria-hidden="true">×</span>
        </button>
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
          <Image
            className="lightbox-image"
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
      </dialog>
    </div>
  );
}
