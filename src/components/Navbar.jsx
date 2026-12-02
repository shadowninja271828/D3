'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const navLinks = [
  { num: '01', href: '#programs', label: 'Floor' },
  { num: '02', href: '#plans', label: 'Plans' },
  { num: '03', href: '#reviews', label: 'Reviews' },
  { num: '04', href: '#location', label: 'Visit' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const trialUrl = buildWhatsAppUrl(
    gymConfig.contact.whatsappNumber,
    gymConfig.contact.defaultTrialMessage
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#232732] bg-[#0a0b0e]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#home"
          className="flex min-h-[44px] items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ea580c]"
        >
          <div className="h-9 w-9 shrink-0 overflow-hidden border border-[#d97706]/50 bg-[#12141a]">
            {!logoError ? (
              <img
                src={gymConfig.branding.logo}
                alt={`${gymConfig.name} emblem`}
                className="h-full w-full object-cover"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="font-display flex h-full w-full items-center justify-center text-sm font-bold text-[#ea580c]">
                RF
              </span>
            )}
          </div>
          <div className="leading-none">
            <span className="font-display block text-lg font-bold tracking-[0.12em] text-[#f2efe9] uppercase">
              {gymConfig.name}
            </span>
            <span className="font-mono-tech mt-0.5 block text-[10px] tracking-[0.2em] text-[#8f96a3] uppercase">
              CHAMPADANGA
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#8f96a3] uppercase transition-colors hover:text-[#f2efe9]"
            >
              <span className="font-mono-tech text-[10px] text-[#d97706] transition-colors group-hover:text-[#ea580c]">
                {link.num}
              </span>
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center gap-2 border border-[#ea580c] bg-[#ea580c] px-4 py-2 text-xs font-bold tracking-[0.14em] text-[#f2efe9] uppercase transition-colors hover:bg-[#c2410c] sm:inline-flex"
          >
            <span>Free Trial</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#232732] bg-[#12141a] text-[#f2efe9] transition-colors hover:border-[#ea580c] md:hidden"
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
            className="overflow-hidden border-t border-[#232732] bg-[#12141a] md:hidden"
          >
            <nav className="flex flex-col px-4 py-3" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[46px] items-center justify-between border-b border-[#232732]/70 text-xs font-semibold tracking-[0.16em] text-[#f2efe9] uppercase last:border-b-0"
                >
                  <span>{link.label}</span>
                  <span className="font-mono-tech text-[11px] text-[#d97706]">
                    {link.num}
                  </span>
                </a>
              ))}
              <a
                href={trialUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-3 flex min-h-[46px] items-center justify-center gap-2 bg-[#ea580c] px-4 py-2.5 text-xs font-bold tracking-[0.14em] text-[#f2efe9] uppercase"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Book Free Trial on WhatsApp</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
