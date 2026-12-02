import type { Metadata } from "next";
import "./globals.css";
import { resolveImage, themeImageSources } from "@/data/theme-images";
import { site } from "@/data/site";
import { SkipLink } from "@/components/layout/skip-link";
import { Grain } from "@/components/layout/grain";
import { MotionProvider } from "@/components/motion/provider";
import { ThemeGraphics } from "@/themes/graphics";
import { ThemeSwitcher } from "@/components/theme-switcher/switcher";
import { ThemeProvider } from "@/themes/context";
import { themeScript } from "@/themes/script";
import { fontClasses } from "@/themes/fonts";

const title = `${site.name} — ${site.tagline}`;
const preview = {
  url: resolveImage("cinematic", "og"),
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
    <html lang="en" className={fontClasses} data-theme="cinematic" data-intensity="full" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider images={themeImageSources}>
          <MotionProvider>
            <SkipLink />
            <Grain />
            <ThemeGraphics />
            {children}
            <ThemeSwitcher />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
