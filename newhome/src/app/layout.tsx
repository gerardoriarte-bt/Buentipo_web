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
  title: 'BuenTipo',
  description: 'A Digital Agency!',
  icons: {
    icon: '/favicon.ico',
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
