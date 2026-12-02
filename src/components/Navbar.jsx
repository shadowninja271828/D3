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
    <header className="sticky top-0 z-40 border-b border-[#262832]/80 bg-[#0b0b0d]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#home"
          className="flex min-h-[44px] items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f59e0b]"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[#f59e0b]/45 bg-[#121318]">
            {!logoError ? (
              <img
                src={gymConfig.branding.logo}
                alt={`${gymConfig.name} logo`}
                className="h-full w-full object-cover"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="font-display flex h-full w-full items-center justify-center text-base text-[#f59e0b]">
                RF
              </span>
            )}
          </div>
          <div className="leading-none">
            <span className="font-display block text-lg tracking-wider text-[#f3f4f6] uppercase">
              ROYAL
            </span>
            <span className="block text-[10px] font-bold tracking-[0.26em] text-[#f59e0b] uppercase">
              FITNESS
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative inline-flex min-h-[44px] items-center text-sm font-medium text-[#9ca3af] transition-colors hover:text-[#f3f4f6]"
            >
              <span>{link.label}</span>
              <span className="absolute right-0 bottom-2 left-0 h-[2px] origin-left scale-x-0 bg-[#f59e0b] transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={gymConfig.contact.phoneHref}
            aria-label={`Call ${gymConfig.name}`}
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-[#262832] bg-[#121318] text-[#f3f4f6] transition-colors hover:border-[#f59e0b] hover:text-[#f59e0b] sm:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center gap-2 rounded-full bg-[#f59e0b] px-5 py-2.5 text-xs font-extrabold tracking-wider text-[#0b0b0d] uppercase transition-colors hover:bg-[#d97706] sm:inline-flex"
          >
            <span>Book Free Trial</span>
          </motion.a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#262832] bg-[#121318] text-[#f3f4f6] transition-colors hover:border-[#f59e0b] md:hidden"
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
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#262832] bg-[#121318] md:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-3" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#f3f4f6] transition-colors hover:bg-[#1a1c23]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={trialUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#f59e0b] px-5 py-2.5 text-xs font-extrabold tracking-wider text-[#0b0b0d] uppercase transition-colors hover:bg-[#d97706]"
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
