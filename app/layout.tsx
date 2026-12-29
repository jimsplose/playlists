import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { foolsSpringAsset, foolsSpringPath } from '../lib/mix-paths';
import './globals.css';

const title = 'Fool’s Spring — 12 songs for Melbourne’s indecisive weather';
const description =
  'Twelve songs for windows down, late blooming jasmine, cupboard decluttering, and weather that may change its mind.';
const socialImage = foolsSpringAsset('social/fools-spring-social.png');

export const metadata: Metadata = {
  metadataBase: new URL('https://jimyencken.com'),
  alternates: { canonical: foolsSpringPath },
  title,
  description,
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: foolsSpringPath,
    siteName: "Fool's Spring",
    title,
    description,
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        alt: "Fool's Spring CD against a blue and orange watercolour background",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [socialImage],
  },
  icons: {
    icon: foolsSpringAsset('favicon-32x32.png'),
    apple: foolsSpringAsset('apple-touch-icon.png'),
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-AU">
      <body>{children}</body>
    </html>
  );
}
