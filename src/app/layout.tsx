import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://zchencha.com'),
  title: 'zchencha — Moments in motion',
  description: 'Instagram Reels, YouTube vlogs, creative projects, and everyday moments from zchencha.',
  openGraph: {
    title: 'zchencha — Moments in motion',
    description: 'Instagram Reels, YouTube vlogs, creative projects, and everyday moments from zchencha.',
    url: 'https://zchencha.com',
    siteName: 'zchencha',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
