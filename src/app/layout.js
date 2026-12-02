import { Anton, Inter } from 'next/font/google';
import './globals.css';
import { gymConfig } from '../data/gymConfig';

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const pageTitle = `${gymConfig.name} | ${gymConfig.location.shortArea}`;
const pageDescription = `${gymConfig.tagline} Rated ${gymConfig.trust.googleRating} ★ (${gymConfig.trust.reviewCount} reviews). Open ${gymConfig.hours.summary}.`;

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0b0c0f' },
    { media: '(prefers-color-scheme: light)', color: '#f7f5f0' },
  ],
};

export const metadata = {
  metadataBase: new URL(`${gymConfig.siteUrl}/`),
  title: pageTitle,
  description: pageDescription,
  icons: {
    icon: [{ url: gymConfig.branding.logo, type: 'image/jpeg' }],
    shortcut: [{ url: gymConfig.branding.logo, type: 'image/jpeg' }],
    apple: [{ url: gymConfig.branding.logo, type: 'image/jpeg' }],
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: `${gymConfig.siteUrl}/`,
    siteName: gymConfig.name,
    title: pageTitle,
    description: pageDescription,
    images: [
      {
        url: gymConfig.branding.ogImage,
        width: 1024,
        height: 1024,
        alt: `${gymConfig.name} Logo — ${gymConfig.location.shortArea}`,
      },
      {
        url: gymConfig.branding.heroImage,
        width: 1200,
        height: 800,
        alt: gymConfig.branding.heroImageAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: [gymConfig.branding.ogImage],
  },
  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black-translucent',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <body className="min-h-dvh bg-[#0b0c0f] font-sans text-[#f3f4f6] antialiased selection:bg-[#f97316] selection:text-[#0b0c0f]">
        {children}
      </body>
    </html>
  );
}
