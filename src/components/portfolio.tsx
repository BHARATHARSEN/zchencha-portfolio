'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { motion, MotionConfig, useReducedMotion, useScroll, useTransform, type Variants } from 'motion/react';
import Lenis from 'lenis';
import { site, videos } from '@/data/site';

const rise: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>;
}

function SmoothScroll() {
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (reduceMotion) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.09 });
    return () => lenis.destroy();
  }, [reduceMotion]);
  return null;
}

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return <motion.div className={className} variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.18 }} transition={{ delay: reduceMotion ? 0 : delay }}>{children}</motion.div>;
}

function HeroPortrait() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 42]);
  return <motion.div ref={ref} className="hero-portrait" style={{ y }}>
    <Image src={site.images.hero} alt="Studio portrait of zchencha in a navy blazer" fill priority sizes="(max-width: 600px) 82vw, 42vw" />
    <span className="portrait-tag">zchencha · creator</span>
  </motion.div>;
}

export function Portfolio() {
  const reduceMotion = useReducedMotion();
  return <MotionConfig reducedMotion="user">
    <SmoothScroll />
    <main>
      <header className="topbar wrap">
        <a className="wordmark" href="#home" aria-label="zchencha home">zc<span>.</span></a>
        <nav aria-label="Main navigation"><a href="#about">About</a><a href="#content">Videos</a><a href="#gallery">Gallery</a></nav>
        <a className="nav-contact" href="#contact">Let’s talk <Arrow diagonal /></a>
      </header>

      <section className="hero wrap" id="home">
        <motion.div className="hero-copy" variants={stagger} initial="hidden" animate="visible">
          <motion.p className="eyebrow" variants={rise}><span className="status-dot" /> Instagram Reels · YouTube vlogs</motion.p>
          <motion.h1 variants={rise}>Make room<br />for <span>what’s next.</span></motion.h1>
          <motion.p className="hero-intro" variants={rise}>{site.bio} <span className="todo-marker">{site.bioTodo}</span></motion.p>
          <motion.div className="hero-actions" variants={rise}><a className="button button-dark" href="#content">Watch the videos <Arrow /></a><a className="text-link" href="#about">A little about me <Arrow /></a></motion.div>
        </motion.div>
        <HeroPortrait />
        <div className="hero-index"><span>zchencha.com</span><a href="#about">Scroll to explore ↓</a></div>
      </section>

      <section className="about section-pad" id="about">
        <div className="wrap about-grid">
          <Reveal className="section-label"><span>01</span> About</Reveal>
          <Reveal className="about-main" delay={0.08}><p className="kicker">A short introduction</p><h2>Sharing moments, <em>one video at a time.</em></h2><p className="body-large">{site.bio}</p><a className="text-link" href={site.instagram} target="_blank" rel="noreferrer">Find me on Instagram <Arrow diagonal /></a></Reveal>
          <Reveal className="about-photo" delay={0.16}><Image src={site.images.about} alt="A thoughtful workday by the window" fill sizes="(max-width: 600px) 80vw, 22vw" /><span>IN BETWEEN MOMENTS</span></Reveal>
        </div>
      </section>

      <section className="content section-pad" id="content">
        <div className="wrap">
          <div className="section-heading"><Reveal><div className="section-label"><span>02</span> YouTube</div><h2>Recent <em>videos.</em></h2></Reveal><Reveal delay={0.1}><p>Vlogs and moments from the channel, What’s your plan bro.</p></Reveal></div>
          <motion.div className="video-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }}>
            {videos.map((video) => <motion.a className="video-card" variants={rise} key={video.id} href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer">
              <div className="video-thumb"><Image src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt={`Thumbnail for ${video.title}`} fill sizes="(max-width: 700px) 90vw, 31vw" /><span className="play-button">▶</span></div>
              <div className="video-meta"><div><span className="kicker">{video.date}</span><h3>{video.title}</h3>{video.description && <p>{video.description}</p>}</div><span className="round-arrow"><Arrow diagonal /></span></div>
            </motion.a>)}
          </motion.div>
          <div className="all-social"><span>More from zchencha</span><a href={site.youtubeChannel} target="_blank" rel="noreferrer">YouTube channel <Arrow diagonal /></a><a href={site.instagram} target="_blank" rel="noreferrer">Instagram profile <Arrow diagonal /></a></div>
        </div>
      </section>

      <section className="gallery section-pad" id="gallery">
        <div className="wrap">
          <div className="section-heading"><Reveal><div className="section-label"><span>03</span> Gallery</div><h2>A few <em>frames.</em></h2></Reveal><Reveal delay={0.1}><p>Portraits and scenes from zchencha’s visual world.</p></Reveal></div>
          <motion.div className="gallery-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }}>
            {site.images.gallery.map((image, index) => <motion.figure className={`gallery-item ${image.shape}`} variants={rise} key={image.src + index}>
              <motion.div className="gallery-image" whileHover={reduceMotion ? undefined : { scale: 1.035 }} transition={{ duration: 0.45, ease: 'easeOut' }}><Image src={image.src} alt={image.alt} fill sizes="(max-width: 600px) 90vw, 45vw" />{index === 1 && <span className="gallery-accent">SIGNAL / 01</span>}</motion.div>
            </motion.figure>)}
          </motion.div>
        </div>
      </section>

      <section className="contact section-pad" id="contact"><div className="wrap contact-inner"><Reveal className="section-label"><span>04</span> Say hello</Reveal><Reveal className="contact-copy" delay={0.08}><h2>Find me on<br /><em>the internet.</em></h2><p>Watch along on YouTube or find the Instagram profile.</p><div className="contact-actions"><a className="button button-light" href={site.youtube} target="_blank" rel="noreferrer">YouTube <Arrow diagonal /></a><a className="button button-outline" href={site.instagram} target="_blank" rel="noreferrer">Instagram <Arrow diagonal /></a></div></Reveal><Reveal className="contact-side" delay={0.16}><span className="contact-star">✳</span><p>Instagram Reels<br />and YouTube vlogs.</p><span>zchencha.com</span></Reveal></div></section>

      <footer className="footer wrap"><a className="wordmark" href="#home">zc<span>.</span></a><span>zchencha · zchencha.com</span><div><a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={site.youtube} target="_blank" rel="noreferrer">YouTube</a><a href="#home">Back to top ↑</a></div></footer>
    </main>
  </MotionConfig>;
}
