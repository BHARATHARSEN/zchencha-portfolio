import { Geist, Instrument_Serif } from "next/font/google";

const sans = Geist({ subsets: ["latin"], variable: "--display", preload: true });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--editorial",
  preload: true,
});

export const fontClasses = [sans.variable, serif.variable].join(" ");
