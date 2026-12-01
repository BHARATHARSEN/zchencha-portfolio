"use client";

import { useRef } from "react";
import { useHomeMotion } from "./motion/director";
import { Footer } from "./layout/footer";
import { Header } from "./layout/header";
import { About } from "./sections/about";
import { Contact } from "./sections/contact";
import { Gallery } from "./sections/gallery";
import { Hero } from "./sections/hero";
import { Marquee } from "./sections/marquee";
import { Projects } from "./sections/projects";
import { Reels } from "./sections/reels";
import { Socials } from "./sections/socials";
import { IntroLoader } from "./motion/intro-loader";

export function Portfolio() {
  const root = useRef<HTMLDivElement>(null);
  useHomeMotion({ root });

  return (
    <div ref={root}>
      <IntroLoader />
      <div className="scroll-progress" aria-hidden="true" />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Marquee />
        <About />
        <Reels />
        <Projects />
        <Gallery />
        <Socials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
