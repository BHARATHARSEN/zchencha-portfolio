import type { Metadata } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/motion/provider";
import { Geist, Instrument_Serif } from "next/font/google";
const sans = Geist({ subsets: ["latin"], variable: "--display" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--editorial",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zchencha.com"),
  title: "zchencha — Moments in motion",
  description:
    "Instagram Reels, YouTube vlogs, creative projects, and everyday moments from zchencha.",
  openGraph: {
    title: "zchencha — Moments in motion",
    description:
      "Instagram Reels, YouTube vlogs, creative projects, and everyday moments from zchencha.",
    url: "https://zchencha.com",
    siteName: "zchencha",
    type: "website",
    images: ["/images/confident-studio-portrait.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={sans.variable + " " + serif.variable}>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
