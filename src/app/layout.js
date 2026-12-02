import { Barlow_Condensed, Inter } from 'next/font/google';
import './globals.css';
import { gymConfig } from '../data/gymConfig';

const barlowCondensed = Barlow_Condensed({
  weight: ['600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata = {
  title: `${gymConfig.name} | ${gymConfig.location.shortArea}`,
  description: gymConfig.tagline,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${barlowCondensed.variable} ${inter.variable}`}>
      <body className="min-h-dvh bg-[#070708] font-sans text-[#f3f4f6] antialiased selection:bg-[#f97316] selection:text-[#070708]">
        {children}
      </body>
    </html>
  );
}
