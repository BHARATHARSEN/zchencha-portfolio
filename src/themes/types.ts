export type GraphicsKind = "rules" | "glitch" | "gate" | "grid" | "field";

/** CSS custom properties shared by the root and all theme scopes. */
export type ThemeTokens = Readonly<
  Record<
    | "--black"
    | "--surface"
    | "--white"
    | "--muted"
    | "--line"
    | "--orange"
    | "--accent-2"
    | "--font-display"
    | "--font-body"
    | "--font-serif"
    | "--font-label"
    | "--curtain-bg"
    | "--focus-ring",
    string
  >
>;

export type MotionPreset = {
  lenis: { lerp: number; wheelMultiplier: number; touchMultiplier: number };
  ease: {
    out: string;
    inOut: string;
    reveal: string;
    spring: { stiffness: number; damping: number };
  };
  dur: { reveal: number; stagger: number; hover: number };
  hero:
    "expand" | "split-gate" | "glitch-in" | "film-gate" | "slab-drop" | "bloom";
  heroPinEnd: string;
  marquee: {
    seconds: number;
    skewMax: number;
    dir: 1 | -1;
    style: "band" | "ticker" | "sprocket" | "slab" | "ribbon" | "rule";
  };
  aboutPinEnd: string;
  aboutWords: "fade" | "mask-up" | "scramble" | "highlight" | "blur-in" | "ink";
  reels: {
    cardTilt: number;
    cardScale: [number, number];
    progress: "bar" | "counter" | "segments" | "frames";
  };
  galleryPinEnd: string;
  gallery: {
    scatter: number;
    rotateMax: number;
    ease: string;
    stagger: number;
  };
  work:
    | "still-follow"
    | "clip-reveal"
    | "rgb-split"
    | "invert-row"
    | "frame-cut"
    | "glass-lift";
  reveal: "mask-up" | "fade-up" | "scan" | "develop" | "hard-cut" | "blur-up";
  route: {
    kind:
      | "curtain-up"
      | "column-wipe"
      | "scanline"
      | "film-burn"
      | "hard-cut"
      | "blur-dissolve";
    out: number;
    in: number;
    ease: string;
  };
  cursor: {
    kind: "ring" | "serif-dot" | "crosshair" | "film-dot" | "square" | "blob";
    ringLag: number;
    dotLag: number;
  };
};
