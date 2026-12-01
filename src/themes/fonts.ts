import { Geist, Instrument_Serif, Fraunces, Instrument_Sans } from "next/font/google";

const sans = Geist({ subsets: ["latin"], variable: "--display", preload: true });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--editorial",
  preload: true,
});

const fraunces = Fraunces({ subsets: ["latin"], weight: "variable", axes: ["opsz", "SOFT"], style: ["normal", "italic"], variable: "--f-fraunces", preload: false, display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-instrument-sans", preload: false, display: "swap" });

export const fontClasses = [sans, serif, fraunces, instrument].map((font) => font.variable).join(" ");
