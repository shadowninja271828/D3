'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#programs', label: 'Programs' },
  { href: '#plans', label: 'Pricing' },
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
    <header className="sticky top-0 z-40 border-b border-[#272a30] bg-[#101113]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#home"
          className="flex min-h-[44px] items-center gap-3 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]"
        >
          <div className="h-9 w-9 shrink-0 overflow-hidden rounded-md border border-[#272a30] bg-[#17191c]">
            {!logoError ? (
              <img
                src={gymConfig.branding.logo}
                alt={`${gymConfig.name} logo`}
                className="h-full w-full object-cover"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="font-display flex h-full w-full items-center justify-center text-base font-bold text-[#dc2626]">
                RF
              </span>
            )}
          </div>
          <div className="leading-none">
            <span className="font-display block text-xl font-extrabold tracking-wider text-[#efece6] uppercase">
              {gymConfig.name}
            </span>
            <span className="mt-0.5 block text-[10px] font-medium tracking-[0.2em] text-[#9ca3af] uppercase">
              Champadanga
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#9ca3af] transition-colors hover:text-[#efece6]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={gymConfig.contact.phoneHref}
            aria-label={`Call ${gymConfig.name}`}
            className="hidden h-11 w-11 items-center justify-center rounded-md border border-[#272a30] bg-[#17191c] text-[#efece6] transition-colors hover:border-[#dc2626] hover:text-[#dc2626] sm:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center gap-2 rounded-md bg-[#dc2626] px-4 py-2.5 text-xs font-bold tracking-wider text-[#efece6] uppercase transition-colors hover:bg-[#b91c1c] sm:inline-flex"
          >
            <span>Book Free Trial</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#272a30] bg-[#17191c] text-[#efece6] transition-colors hover:border-[#dc2626] md:hidden"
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
            className="overflow-hidden border-t border-[#272a30] bg-[#17191c] md:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-3" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-[#efece6] transition-colors hover:bg-[#101113]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={trialUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#dc2626] px-4 py-2.5 text-xs font-bold tracking-wider text-[#efece6] uppercase transition-colors hover:bg-[#b91c1c]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Book Free Trial</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
