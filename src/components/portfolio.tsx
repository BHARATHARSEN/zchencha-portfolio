'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { projects, site, videos } from '@/data/site';

gsap.registerPlugin(ScrollTrigger);

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>;
}

function MotionDirector() {
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (reduceMotion) return;

    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, anchors: true });
    lenis.on('scroll', ScrollTrigger.update);

    let pointerCleanup: (() => void) | undefined;
    const context = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.18 });
      intro.from('.nav-inner', { y: -24, opacity: 0, duration: 0.8 })
        .from('.hero-kicker, .hero-cta', { y: 20, opacity: 0, duration: 0.75, stagger: 0.12 }, '-=0.3')
        .from('.hero-title-line', { yPercent: 115, rotateX: -12, opacity: 0, duration: 1.05, stagger: 0.1 }, '-=0.45')
        .from('.hero-note, .hero-index', { y: 18, opacity: 0, duration: 0.7, stagger: 0.12 }, '-=0.55')
        .from('.hero-visual', { clipPath: 'inset(10% 0 10% 0)', scale: 1.08, opacity: 0, duration: 1.2 }, '-=1.05');

      gsap.to('.hero-image', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
      });
      gsap.to('.hero-copy', {
        y: -80,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.2 },
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.fromTo(element, { y: 42, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 86%', once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
        gsap.fromTo(group.children, { y: 34, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.72, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: group, start: 'top 84%', once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>('.section-wipe').forEach((section) => {
        gsap.fromTo(section, { clipPath: 'inset(7% 0 0 0)' }, {
          clipPath: 'inset(0% 0 0 0)', duration: 1, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 88%', once: true },
        });
      });

      if (finePointer) {
        const cursor = cursorRef.current;
        const cursorX = gsap.quickTo(cursor, 'x', { duration: 0.22, ease: 'power3' });
        const cursorY = gsap.quickTo(cursor, 'y', { duration: 0.22, ease: 'power3' });
        const onPointerMove = (event: PointerEvent) => { cursorX(event.clientX); cursorY(event.clientY); };
        window.addEventListener('pointermove', onPointerMove, { passive: true });
        const hoverTargets = gsap.utils.toArray<HTMLElement>('a, button, [data-tilt]');
        const onEnter = () => cursor?.classList.add('cursor-active');
        const onLeave = () => cursor?.classList.remove('cursor-active');
        hoverTargets.forEach((target) => {
          target.addEventListener('pointerenter', onEnter);
          target.addEventListener('pointerleave', onLeave);
        });

        const magneticTargets = gsap.utils.toArray<HTMLElement>('[data-magnetic]');
        const magnets = magneticTargets.map((target) => {
          const xTo = gsap.quickTo(target, 'x', { duration: 0.35, ease: 'power3.out' });
          const yTo = gsap.quickTo(target, 'y', { duration: 0.35, ease: 'power3.out' });
          const move = (event: PointerEvent) => {
            const rect = target.getBoundingClientRect();
            xTo((event.clientX - rect.left - rect.width / 2) * 0.16);
            yTo((event.clientY - rect.top - rect.height / 2) * 0.16);
          };
          const reset = () => { xTo(0); yTo(0); };
          target.addEventListener('pointermove', move);
          target.addEventListener('pointerleave', reset);
          return () => { target.removeEventListener('pointermove', move); target.removeEventListener('pointerleave', reset); };
        });

        const tilts = gsap.utils.toArray<HTMLElement>('[data-tilt]').map((target) => {
          const rx = gsap.quickTo(target, 'rotateX', { duration: 0.4, ease: 'power3.out' });
          const ry = gsap.quickTo(target, 'rotateY', { duration: 0.4, ease: 'power3.out' });
          const move = (event: PointerEvent) => {
            const rect = target.getBoundingClientRect();
            ry(((event.clientX - rect.left) / rect.width - 0.5) * 5);
            rx(-((event.clientY - rect.top) / rect.height - 0.5) * 5);
          };
          const reset = () => { rx(0); ry(0); };
          target.addEventListener('pointermove', move);
          target.addEventListener('pointerleave', reset);
          return () => { target.removeEventListener('pointermove', move); target.removeEventListener('pointerleave', reset); };
        });

        pointerCleanup = () => {
          window.removeEventListener('pointermove', onPointerMove);
          hoverTargets.forEach((target) => {
            target.removeEventListener('pointerenter', onEnter);
            target.removeEventListener('pointerleave', onLeave);
          });
          magnets.forEach((cleanup) => cleanup());
          tilts.forEach((cleanup) => cleanup());
        };
      }
    });

    return () => {
      pointerCleanup?.();
      context.revert();
      lenis.destroy();
    };
  }, []);

  return <span ref={cursorRef} className="custom-cursor" aria-hidden="true" />;
}

export function Portfolio() {
  return <>
    <MotionDirector />
    <div className="grain-overlay" aria-hidden="true" />
    <header className="topbar">
      <div className="wrap nav-inner">
        <a className="wordmark" href="#home" aria-label="zchencha home">zc<span>.</span></a>
        <nav aria-label="Main navigation"><a href="#about">About</a><a href="#videos">Videos</a><a href="#projects">Projects</a><a href="#gallery">Gallery</a></nav>
        <a className="nav-contact magnetic" data-magnetic href="#contact">Let’s connect <Arrow diagonal /></a>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <p className="hero-kicker"><span className="orange-rule" /> Creator / storyteller</p>
            <h1 className="hero-title"><span className="title-mask"><span className="hero-title-line ghost">Moments</span></span><span className="title-mask"><span className="hero-title-line">in motion<span className="orange-dot">.</span></span></span></h1>
            <div className="hero-bottom">
              <p className="hero-note">Instagram Reels<br />&amp; YouTube vlogs</p>
              <a className="round-cta magnetic" data-magnetic href="#videos" aria-label="Explore videos">↓</a>
              <a className="hero-cta" href="#about">Scroll to explore <span>↓</span></a>
            </div>
          </div>
          <figure className="hero-visual" data-tilt>
            <div className="hero-image"><Image src={site.images.hero} alt="Studio portrait of zchencha in a navy blazer" fill priority sizes="(max-width: 700px) 88vw, 48vw" /></div>
            <figcaption><span>01 / 06</span><span>Behind the frame</span></figcaption>
          </figure>
          <div className="hero-index"><span>zchencha.com</span><span>Creator portfolio / 2026</span></div>
        </div>
      </section>

      <section className="about section-wipe" id="about">
        <div className="wrap about-layout">
          <div className="section-count" data-reveal><span>01</span> The person</div>
          <div className="about-copy" data-reveal><p className="eyebrow">A short introduction</p><h2>Everyday life,<br /><span className="ghost">a little closer.</span></h2><p className="body-copy">{site.bio}</p><p className="todo-marker">{site.bioTodo}</p><a className="underline-link" href={site.instagram} target="_blank" rel="noreferrer">Find me on Instagram <Arrow diagonal /></a></div>
          <figure className="about-photo" data-tilt><Image src={site.images.about} alt="A thoughtful workday by the window" fill sizes="(max-width: 700px) 80vw, 27vw" /><figcaption>In between moments</figcaption></figure>
        </div>
      </section>

      <section className="videos section-wipe" id="videos">
        <div className="wrap">
          <div className="section-heading" data-reveal><div><div className="section-count"><span>02</span> The channel</div><h2>Stories to<br /><span className="ghost">come back to.</span></h2></div><p>Little windows into the days, ideas, and things worth sharing.</p></div>
          <div className="video-grid" data-stagger>{videos.map((video, index) => <a className="video-card" data-tilt key={video.id} href={video.href}>
            <div className="video-thumb"><Image src={video.thumbnail} alt={`Sample thumbnail for ${video.title}`} fill sizes="(max-width: 700px) 90vw, 31vw" /><span className="play-button" aria-hidden="true">▶</span><span className="video-index">FILM 0{index + 1}</span></div>
            <div className="video-info"><div><span className="eyebrow">{video.date}</span><h3>{video.title}</h3><p>{video.description}</p></div><span className="round-arrow"><Arrow diagonal /></span></div>
          </a>)}</div>
          <div className="social-links"><span>Keep watching</span><a href={site.youtubeChannel} target="_blank" rel="noreferrer">YouTube channel <Arrow diagonal /></a><a href={site.instagram} target="_blank" rel="noreferrer">Instagram Reels <Arrow diagonal /></a></div>
        </div>
      </section>

      <section className="projects section-wipe" id="projects">
        <div className="wrap">
          <div className="section-heading" data-reveal><div><div className="section-count"><span>03</span> Selected work</div><h2>Ideas made<br /><span className="ghost">into something.</span></h2></div><p>A few creative projects, experiments, and things in progress.</p></div>
          <div className="project-list" data-stagger>{projects.map((project, index) => <a className="project-row" data-magnetic key={project.name} href={project.href}>
            <span className="project-number">0{index + 1}</span><span className="project-name">{project.name}</span><span className="project-description">{project.description}</span><span className="project-arrow"><Arrow diagonal /></span>
          </a>)}</div>
        </div>
      </section>

      <section className="gallery section-wipe" id="gallery">
        <div className="wrap">
          <div className="section-heading" data-reveal><div><div className="section-count"><span>04</span> Still frames</div><h2>Collected<br /><span className="ghost">along the way.</span></h2></div><p>Snapshots, scenes, and fragments of the visual world.</p></div>
          <div className="gallery-grid" data-stagger>{site.images.gallery.map((image, index) => <figure className={`gallery-item ${image.shape}`} data-tilt key={image.src + index}><Image src={image.src} alt={image.alt} fill sizes="(max-width: 700px) 90vw, 45vw" />{index === 1 && <figcaption>Signal / 01</figcaption>}</figure>)}</div>
        </div>
      </section>

      <section className="contact section-wipe" id="contact">
        <div className="wrap contact-layout"><div className="section-count" data-reveal><span>05</span> Get in touch</div><div className="contact-copy" data-reveal><p className="eyebrow">Have something in mind?</p><h2>Let’s make<br /><span className="ghost ghost-orange">a good story.</span></h2><p>For collaborations, conversations, or a simple hello.</p><div className="contact-actions"><a className="button button-orange magnetic" data-magnetic href={`mailto:${site.email}`}>Say hello <Arrow diagonal /></a><a className="button button-quiet" href={site.youtube} target="_blank" rel="noreferrer">YouTube <Arrow diagonal /></a><a className="button button-quiet" href={site.instagram} target="_blank" rel="noreferrer">Instagram <Arrow diagonal /></a></div></div><div className="contact-aside" data-reveal><span className="asterisk">✳</span><p>Instagram Reels<br />and YouTube vlogs.</p><a href={`mailto:${site.email}`}>{site.email}</a></div></div>
      </section>
    </main>

    <footer className="footer wrap"><a className="wordmark" href="#home">zc<span>.</span></a><span>zchencha · zchencha.com</span><div><a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={site.youtube} target="_blank" rel="noreferrer">YouTube</a><a href="#home">Back to top ↑</a></div></footer>
  </>;
}
