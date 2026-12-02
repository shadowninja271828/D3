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

export const metadata = {
  title: `${gymConfig.name} | ${gymConfig.location.shortArea}`,
  description: gymConfig.tagline,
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
