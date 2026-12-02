import { Barlow_Condensed, DM_Sans } from 'next/font/google';
import './globals.css';
import { gymConfig } from '../data/gymConfig';

const barlowCondensed = Barlow_Condensed({
  weight: ['600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  weight: ['400', '500', '700'],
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
    <html lang="en" className={`${barlowCondensed.variable} ${dmSans.variable}`}>
      <body className="min-h-dvh bg-[#101113] font-sans text-[#efece6] antialiased selection:bg-[#dc2626] selection:text-[#efece6]">
        {children}
      </body>
    </html>
  );
}
