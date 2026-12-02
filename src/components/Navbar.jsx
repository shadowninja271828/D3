'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageCircle, Moon, Phone, Sun, X } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#programs', label: 'Programs' },
  { href: '#plans', label: 'Plans' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#location', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const saved = window.localStorage.getItem('rf-theme');
    if (saved === 'light' || saved === 'dark') {
      setTheme(saved);
      document.documentElement.dataset.theme = saved;
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem('rf-theme', next);
  };

  const trialUrl = buildWhatsAppUrl(
    gymConfig.contact.whatsappNumber,
    gymConfig.contact.defaultTrialMessage
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#252934]/80 bg-[#0b0c0f]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#home"
          className="flex min-h-[44px] items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316]"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[#f97316]/40 bg-[#13151b]">
            {!logoError ? (
              <img
                src={gymConfig.branding.logo}
                alt={`${gymConfig.name} logo`}
                className="h-full w-full object-cover"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="font-display flex h-full w-full items-center justify-center text-base text-[#f97316]">
                RF
              </span>
            )}
          </div>
          <div className="leading-none">
            <span className="font-display block text-lg tracking-wider text-[#f3f4f6] uppercase">
              ROYAL
            </span>
            <span className="block text-[10px] font-semibold tracking-[0.26em] text-[#f97316] uppercase">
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
              <span className="absolute right-0 bottom-2 left-0 h-[2px] origin-left scale-x-0 bg-[#f97316] transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#252934] bg-[#13151b] text-[#f3f4f6] transition-colors hover:border-[#f97316] hover:text-[#f97316]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={gymConfig.contact.phoneHref}
            aria-label={`Call ${gymConfig.name}`}
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-[#252934] bg-[#13151b] text-[#f3f4f6] transition-colors hover:border-[#f97316] hover:text-[#f97316] sm:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center gap-2 rounded-full bg-[#f97316] px-5 py-2.5 text-xs font-bold tracking-wider text-[#0b0c0f] uppercase transition-colors hover:bg-[#ea580c] sm:inline-flex"
          >
            <span>Book Free Trial</span>
          </motion.a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#252934] bg-[#13151b] text-[#f3f4f6] transition-colors hover:border-[#f97316] md:hidden"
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
            className="overflow-hidden border-t border-[#252934] bg-[#13151b] md:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-3" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#f3f4f6] transition-colors hover:bg-[#1b1e26]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={trialUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#f97316] px-5 py-2.5 text-xs font-bold tracking-wider text-[#0b0c0f] uppercase transition-colors hover:bg-[#ea580c]"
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
