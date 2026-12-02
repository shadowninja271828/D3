import './globals.css';
import { gymConfig } from '../data/gymConfig';

export const metadata = {
  title: `${gymConfig.name} | ${gymConfig.location.shortArea}`,
  description: gymConfig.tagline,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-[#0f1115] text-[#f3f4f6] antialiased selection:bg-[#ea580c] selection:text-[#f3f4f6]">
        {children}
      </body>
    </html>
  );
}
