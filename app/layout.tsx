import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { foolsSpringAsset, foolsSpringPath } from '../lib/mix-paths';
import './globals.css';

const title = 'Fool’s Spring — 12 songs for Melbourne’s indecisive weather';
const description =
  'A twelve-song mix for Melbourne’s false spring, when a T-shirt feels like a good idea and the puddles know better. Listen on Apple Music or Spotify.';
const socialImage = foolsSpringAsset('social/fools-spring-ink-og.png');
const socialImageAlt =
  'Fool’s Spring in hand lettering beside an ink-and-watercolour Melbourne tram stop, with a green-shirted figure and rain in the puddle.';
const favicon = foolsSpringAsset('social/fools-spring-ink-32.png');
const appleIcon = foolsSpringAsset('social/fools-spring-ink-180.png');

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
        alt: socialImageAlt,
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [{ url: socialImage, alt: socialImageAlt }],
  },
  icons: {
    icon: { url: favicon, type: 'image/png', sizes: '32x32' },
    apple: { url: appleIcon, type: 'image/png', sizes: '180x180' },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-AU">
      <body>{children}</body>
    </html>
  );
}
