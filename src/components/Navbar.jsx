'use client';

import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const navLinks = [
  { href: '#programs', label: 'Facilities' },
  { href: '#plans', label: 'Plans' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#location', label: 'Location' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const trialUrl = buildWhatsAppUrl(
    gymConfig.contact.whatsappNumber,
    gymConfig.contact.defaultTrialMessage
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#272c38] bg-[#0f1115]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#"
          className="flex min-h-[44px] items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c] rounded-lg"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[#272c38] bg-[#161920]">
            {!logoError ? (
              <img
                src={gymConfig.branding.logo}
                alt={`${gymConfig.name} logo`}
                className="h-full w-full object-cover"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="flex h-full w-full items-center justify-center text-sm font-bold text-[#ea580c]">
                RF
              </span>
            )}
          </div>
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-wide text-[#f3f4f6] uppercase">
              {gymConfig.name}
            </span>
            <span className="block text-xs text-[#9ca3af]">
              {gymConfig.location.shortArea}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="min-h-[44px] inline-flex items-center text-sm font-medium text-[#9ca3af] transition-colors hover:text-[#f3f4f6]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center gap-2 rounded-lg bg-[#ea580c] px-4 py-2.5 text-sm font-semibold text-[#f3f4f6] transition-colors hover:bg-[#c2410c] sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Free Trial</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#272c38] bg-[#161920] text-[#f3f4f6] transition-colors hover:border-[#ea580c] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#272c38] bg-[#161920] px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#f3f4f6] transition-colors hover:bg-[#1d212b]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={trialUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#ea580c] px-4 py-2.5 text-sm font-semibold text-[#f3f4f6] transition-colors hover:bg-[#c2410c]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Book Free Trial on WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
