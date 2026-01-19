import type { Metadata } from 'next';
import localFont from 'next/font/local';

import 'animate.css';

import './globals.css';

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
});
const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
});

const MessinaSans = localFont({
  src: './fonts/MessinaSans-Book.otf',
  variable: '--font-messina-sans',
  weight: '100 900',
});

const SFMono = localFont({
  src: './fonts/SF-Mono.ttf',
  variable: '--font-sf-mono',
  weight: '100 900',
});

const IvyJournalLight = localFont({
  src: './fonts/IvyJournal-Light.otf',
  variable: '--font-ivy-journal-light',
  weight: '100 900',
});

const IvyJournalLightItalic = localFont({
  src: './fonts/IvyJournal-LightItalic.otf',
  variable: '--font-ivy-journal-light-italic',
  weight: '100 900',
});

const KuunariBlack = localFont({
  src: './fonts/Kuunari-BlackCondensed.otf',
  variable: '--font-kuunari-black',
  weight: '100 900',
});

const DentonCondensed = localFont({
  src: './fonts/DentonCondensed-Light.ttf',
  variable: '--font-denton-condensed',
  weight: '100 900',
});

const DentonCondensedItalic = localFont({
  src: './fonts/DentonCondensed-LightItalic.ttf',
  variable: '--font-denton-condensed-italic',
  weight: '100 900',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://buentipo.com'),
  title: {
    default: 'BuenTipo | Poli-Cultural Agency',
    template: '%s | BuenTipo',
  },
  description: 'Buentipo is a fiercely tuned romance between culture and modern narrative. A poli-cultural agency based on planet earth.',
  keywords: ['Digital Agency', 'Creative Agency', 'Web Design', 'Portfolio', 'Buentipo', 'Colombia', 'Advertising'],
  authors: [{ name: 'BuenTipo', url: 'https://buentipo.com' }],
  creator: 'BuenTipo',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://buentipo.com',
    title: 'BuenTipo | Poli-Cultural Agency',
    description: 'Buentipo is a fiercely tuned romance between culture and modern narrative.',
    siteName: 'BuenTipo',
    images: [
      {
        url: '/og-image.jpg', // Ensure this exists or is handled later
        width: 1200,
        height: 630,
        alt: 'BuenTipo Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BuenTipo | Poli-Cultural Agency',
    description: 'Buentipo is a fiercely tuned romance between culture and modern narrative.',
    images: ['/og-image.jpg'],
    creator: '@buentipo',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${MessinaSans.variable} ${SFMono.variable} ${IvyJournalLight.variable} ${IvyJournalLightItalic.variable} ${KuunariBlack.variable} ${DentonCondensed.variable} ${DentonCondensedItalic.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
