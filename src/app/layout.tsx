import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/data/site";
import { SkipLink } from "@/components/layout/skip-link";
import { Grain } from "@/components/layout/grain";
import { MotionProvider } from "@/components/motion/provider";
import { Geist, Instrument_Serif } from "next/font/google";
const sans = Geist({ subsets: ["latin"], variable: "--display" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--editorial",
});

const title = `${site.name} — ${site.tagline}`;
const preview = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "zchencha, studio portrait and wordmark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://" + site.domain),
  title,
  description: site.description,
  alternates: { canonical: "/" },
  twitter: { card: "summary_large_image", images: [preview] },
  openGraph: {
    title,
    description: site.description,
    url: "/",
    siteName: site.name,
    type: "website",
    images: [preview],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={sans.variable + " " + serif.variable}>
        <MotionProvider>
          <SkipLink />
          <Grain />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
