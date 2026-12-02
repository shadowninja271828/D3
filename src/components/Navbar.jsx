'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, Phone, X } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const navLinks = [
  { href: '#programs', label: 'Training' },
  { href: '#plans', label: 'Memberships' },
  { href: '#reviews', label: 'Stories' },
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
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#070708]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#home"
          className="flex min-h-[44px] items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316]"
        >
          <div className="h-9 w-9 shrink-0 overflow-hidden border border-[#f97316]/35 bg-[#0f1013]">
            {!logoError ? (
              <img
                src={gymConfig.branding.logo}
                alt={`${gymConfig.name} logo`}
                className="h-full w-full object-cover"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="font-display flex h-full w-full items-center justify-center text-base font-bold text-[#f97316]">
                RF
              </span>
            )}
          </div>
          <div className="leading-none">
            <span className="font-display block text-xl font-extrabold tracking-[0.1em] text-[#f3f4f6] uppercase">
              {gymConfig.name}
            </span>
            <span className="mt-0.5 block text-[10px] font-semibold tracking-[0.22em] text-[#f97316] uppercase">
              Champadanga
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[44px] items-center text-xs font-semibold tracking-[0.16em] text-[#9ca3af] uppercase transition-colors hover:text-[#f3f4f6]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={gymConfig.contact.phoneHref}
            aria-label={`Call ${gymConfig.name}`}
            className="hidden h-11 w-11 items-center justify-center border border-white/[0.1] bg-[#0f1013] text-[#f3f4f6] transition-colors hover:border-[#f97316] hover:text-[#f97316] sm:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center gap-2 bg-[#f97316] px-5 py-2.5 text-xs font-extrabold tracking-[0.14em] text-[#070708] uppercase transition-colors hover:bg-[#ea580c] sm:inline-flex"
          >
            <span>Free Session</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center border border-white/[0.1] bg-[#0f1013] text-[#f3f4f6] transition-colors hover:border-[#f97316] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#0f1013]/95 backdrop-blur-md md:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-3" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center px-3 text-xs font-semibold tracking-[0.16em] text-[#f3f4f6] uppercase transition-colors hover:bg-white/[0.04]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={trialUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex min-h-[46px] items-center justify-center gap-2 bg-[#f97316] px-4 py-2.5 text-xs font-extrabold tracking-[0.14em] text-[#070708] uppercase transition-colors hover:bg-[#ea580c]"
              >
                <span>Book Your Free Session</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
