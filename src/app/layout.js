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
      <body className="min-h-dvh bg-[#0d0e11] font-sans text-[#f3efea] antialiased selection:bg-[#e11d48] selection:text-[#f3efea]">
        {children}
      </body>
    </html>
  );
}
