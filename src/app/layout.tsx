import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://zchencha.com'),
  title: 'zchencha — Make room for what’s next',
  description: 'A creator, a builder, and a work in progress. Explore zchencha’s videos, ideas, and projects.',
  openGraph: {
    title: 'zchencha — Make room for what’s next',
    description: 'A creator, a builder, and a work in progress.',
    url: 'https://zchencha.com',
    siteName: 'zchencha',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
