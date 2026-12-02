'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function Hero() {
  const [heroError, setHeroError] = useState(false);
  const [crestError, setCrestError] = useState(false);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);

  const trialUrl = buildWhatsAppUrl(
    gymConfig.contact.whatsappNumber,
    gymConfig.contact.defaultTrialMessage
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[88dvh] flex-col justify-between overflow-hidden border-b border-[#232732] bg-[#0a0b0e]"
    >
      {/* Full-bleed Parallax Gym Floor Backdrop */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        {!heroError ? (
          <img
            src={gymConfig.branding.heroImage}
            alt={gymConfig.branding.heroImageAlt}
            className="h-full w-full object-cover object-center opacity-45"
            onError={() => setHeroError(true)}
          />
        ) : (
          <div className="h-full w-full bg-[#12141a]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0b0e] via-[#0a0b0e]/85 to-[#0a0b0e]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b0e] via-transparent to-[#0a0b0e]/60" />
      </motion.div>

      {/* Top Monospace Metadata Strip */}
      <div className="relative z-10 border-b border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3 text-[11px] sm:px-6">
          <span className="font-mono-tech tracking-[0.18em] text-[#d97706] uppercase">
            {gymConfig.location.shortArea} · {gymConfig.localName}
          </span>
          <span className="font-mono-tech flex items-center gap-2 tracking-[0.14em] text-[#f2efe9]/80 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ea580c]" />
            <span>OPEN {gymConfig.hours.summary}</span>
          </span>
        </div>
      </div>

      {/* Main Architectural Hero Body */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3"
            >
              <span className="h-[2px] w-10 bg-[#ea580c]" aria-hidden="true" />
              <span className="font-mono-tech text-xs tracking-[0.22em] text-[#f2efe9]/75 uppercase">
                IRON · CARDIO · GUIDED COACHING
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display mt-5 text-5xl leading-[0.95] font-bold tracking-tight text-[#f2efe9] uppercase sm:text-7xl lg:text-[5.25rem]"
            >
              TRAIN WITH{' '}
              <span className="text-[#ea580c]">PURPOSE.</span>
              <span className="mt-1 block text-[#f2efe9]/95">
                LEAVE NOTHING BEHIND.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-sm leading-relaxed text-[#d1d5db] sm:text-base"
            >
              {gymConfig.heroSubhead}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={trialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 bg-[#ea580c] px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-[#f2efe9] uppercase transition-colors hover:bg-[#c2410c]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Book Free Trial on WhatsApp</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#plans"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 border border-white/20 bg-[#0a0b0e]/70 px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-[#f2efe9] uppercase backdrop-blur-sm transition-colors hover:border-[#d97706] hover:text-[#d97706]"
              >
                <span>View Membership Plans</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </motion.div>
          </div>

          {/* Right Column: Framed Royal Fitness Emblem Crest */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:col-span-4 lg:flex lg:justify-end"
          >
            <div className="w-64 border border-[#d97706]/35 bg-[#0a0b0e]/85 p-4 backdrop-blur-md">
              <div className="aspect-square w-full overflow-hidden border border-white/10 bg-[#0a0b0e]">
                {!crestError ? (
                  <img
                    src={gymConfig.branding.logo}
                    alt={`${gymConfig.name} lion crest`}
                    className="h-full w-full object-cover"
                    onError={() => setCrestError(true)}
                  />
                ) : (
                  <div className="font-display flex h-full w-full items-center justify-center text-3xl text-[#ea580c]">
                    ROYAL FITNESS
                  </div>
                )}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#8f96a3] uppercase">
                  OFFICIAL FLOOR
                </span>
                <span className="font-mono-tech text-[11px] font-semibold text-[#d97706]">
                  {gymConfig.trust.googleRating} ★ ({gymConfig.trust.reviewCount})
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom-Anchored 4-Column Architectural Stat Bar */}
      <div className="relative z-10 border-t border-[#232732] bg-[#0a0b0e]/90 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-[#232732] sm:grid-cols-4 sm:divide-y-0">
          {gymConfig.heroStats.map((stat, idx) => (
            <motion.div
              key={stat.index}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25 + idx * 0.07 }}
              className="px-4 py-4 sm:px-6 sm:py-5"
            >
              <span className="font-mono-tech block text-[10px] tracking-[0.2em] text-[#d97706]">
                {stat.index}
              </span>
              <p className="font-display mt-1 text-2xl font-bold tracking-wide text-[#f2efe9] sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-0.5 text-xs text-[#8f96a3]">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
