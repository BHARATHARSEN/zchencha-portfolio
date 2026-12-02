import {
  Geist,
  Instrument_Serif,
  Fraunces,
  Instrument_Sans,
  Unbounded,
  JetBrains_Mono,
  Cormorant_Garamond,
  IBM_Plex_Mono,
  Archivo,
  Sora,
} from "next/font/google";

const sans = Geist({
  subsets: ["latin"],
  variable: "--display",
  preload: true,
});
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--editorial",
  preload: true,
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz", "SOFT"],
  style: ["normal", "italic"],
  variable: "--f-fraunces",
  preload: false,
  display: "swap",
});
const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--f-instrument-sans",
  preload: false,
  display: "swap",
});
const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["500", "800"],
  variable: "--f-unbounded",
  preload: false,
  display: "swap",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--f-jetbrains",
  preload: false,
  display: "swap",
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--f-cormorant",
  preload: false,
  display: "swap",
});
const plex = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--f-plex-mono",
  preload: false,
  display: "swap",
});
const archivo = Archivo({
  subsets: ["latin"],
  weight: "variable",
  axes: ["wdth"],
  variable: "--f-archivo",
  preload: false,
  display: "swap",
});
const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "500", "600"],
  variable: "--f-sora",
  preload: false,
  display: "swap",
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
