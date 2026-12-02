import localFont from "next/font/local";
import "./fonts/fallbacks.css";

const sans = localFont({
  src: [
    {
      path: "./fonts/geist/latin-normal-100-900.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--display",
  preload: true,
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Geist Fallback"],
});

const serif = localFont({
  src: [
    {
      path: "./fonts/instrumentserif/latin-italic-400.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--editorial",
  preload: true,
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Instrument Serif Fallback"],
});

const fraunces = localFont({
  src: [
    {
      path: "./fonts/fraunces/latin-italic-100-900.woff2",
      weight: "100 900",
      style: "italic",
    },
    {
      path: "./fonts/fraunces/latin-normal-100-900.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--f-fraunces",
  preload: false,
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Fraunces Fallback"],
});

const instrument = localFont({
  src: [
    {
      path: "./fonts/instrumentsans/latin-normal-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/instrumentsans/latin-normal-400.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--f-instrument-sans",
  preload: false,
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Instrument Sans Fallback"],
});

const unbounded = localFont({
  src: [
    {
      path: "./fonts/unbounded/latin-normal-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/unbounded/latin-normal-500.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--f-unbounded",
  preload: false,
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Unbounded Fallback"],
});

const jetbrains = localFont({
  src: [
    {
      path: "./fonts/jetbrainsmono/latin-normal-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/jetbrainsmono/latin-normal-400.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--f-jetbrains",
  preload: false,
  display: "swap",
  adjustFontFallback: false,
  fallback: ["JetBrains Mono Fallback"],
});

const cormorant = localFont({
  src: [
    {
      path: "./fonts/cormorantgaramond/latin-italic-500.woff2",
      weight: "500",
      style: "italic",
    },
    {
      path: "./fonts/cormorantgaramond/latin-italic-500.woff2",
      weight: "600",
      style: "italic",
    },
    {
      path: "./fonts/cormorantgaramond/latin-normal-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/cormorantgaramond/latin-normal-500.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--f-cormorant",
  preload: false,
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Cormorant Garamond Fallback"],
});

const plex = localFont({
  src: [
    {
      path: "./fonts/ibmplexmono/latin-normal-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/ibmplexmono/latin-normal-500.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--f-plex-mono",
  preload: false,
  display: "swap",
  adjustFontFallback: false,
  fallback: ["IBM Plex Mono Fallback"],
});

const archivo = localFont({
  src: [
    {
      path: "./fonts/archivo/latin-normal-100-900.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--f-archivo",
  preload: false,
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Archivo Fallback"],
});

const sora = localFont({
  src: [
    {
      path: "./fonts/sora/latin-normal-300.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/sora/latin-normal-300.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/sora/latin-normal-300.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--f-sora",
  preload: false,
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Sora Fallback"],
});

export const fontClasses = [
  sans,
  serif,
  fraunces,
  instrument,
  unbounded,
  jetbrains,
  cormorant,
  plex,
  archivo,
  sora,
]
  .map((font) => font.variable)
  .join(" ");
