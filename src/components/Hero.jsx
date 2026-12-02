'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Dumbbell, MapPin, MessageCircle } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function Hero() {
  const [heroError, setHeroError] = useState(false);

  const trialUrl = buildWhatsAppUrl(
    gymConfig.contact.whatsappNumber,
    gymConfig.contact.defaultTrialMessage
  );

  return (
    <section
      id="home"
      className="relative flex min-h-[86dvh] flex-col justify-between overflow-hidden border-b border-[#232732] bg-[#0a0b0e]"
    >
      {/* Top Monospace Metadata Strip */}
      <div className="relative z-10 border-b border-[#232732]">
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

      {/* Main Architectural Split Hero */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3"
            >
              <span className="h-[2px] w-10 bg-[#ea580c]" aria-hidden="true" />
              <span className="font-mono-tech text-xs tracking-[0.22em] text-[#f2efe9]/75 uppercase">
                IRON · CARDIO · GUIDED COACHING
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display mt-5 text-5xl leading-[0.95] font-bold tracking-tight text-[#f2efe9] uppercase sm:text-6xl lg:text-[4.75rem]"
            >
              TRAIN WITH{' '}
              <span className="text-[#ea580c]">PURPOSE.</span>
              <span className="mt-1 block text-[#f2efe9]/95">
                LEAVE NOTHING BEHIND.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-sm leading-relaxed text-[#9ca3af] sm:text-base"
            >
              {gymConfig.heroSubhead}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={trialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 bg-[#ea580c] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-[#f2efe9] uppercase transition-colors hover:bg-[#c2410c]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Book Free Trial on WhatsApp</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#plans"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 border border-[#232732] bg-[#161920] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-[#f2efe9] uppercase transition-colors hover:border-[#d97706] hover:text-[#d97706]"
              >
                <span>View Plans</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </motion.div>
          </div>

          {/* Right Framed Hero Visual Container (points to /images/hero-gym.jpg with matte fallback) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden border border-[#232732] bg-[#161920]">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161920]">
                {!heroError ? (
                  <>
                    <img
                      src={gymConfig.branding.heroImage}
                      alt={gymConfig.branding.heroImageAlt}
                      className="h-full w-full object-cover"
                      onError={() => setHeroError(true)}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0b0e]/85 via-[#0a0b0e]/20 to-transparent"
                    />
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col justify-between bg-[#161920] p-5 sm:p-7">
                    <div className="flex items-center justify-between border-b border-[#232732] pb-4">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center border border-[#ea580c]/50 bg-[#0a0b0e] text-[#ea580c]">
                          <Dumbbell className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="font-display text-lg font-bold tracking-wide text-[#f2efe9] uppercase">
                            {gymConfig.name} Floor
                          </p>
                          <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#d97706] uppercase">
                            {gymConfig.location.shortArea}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono-tech text-[11px] font-semibold text-[#d97706]">
                        {gymConfig.trust.googleRating} ★
                      </span>
                    </div>

                    <div className="my-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {gymConfig.branding.heroFallbackHighlights.map((item) => (
                        <div
                          key={item.label}
                          className="border border-[#232732] bg-[#0f1115] p-3"
                        >
                          <p className="font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-[#ea580c] uppercase">
                            {item.label}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#d1d5db]">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between border-t border-[#232732] pt-3 text-[11px] text-[#8f96a3]">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#ea580c]" aria-hidden="true" />
                        <span>{gymConfig.location.landmark}</span>
                      </span>
                      <span className="font-mono-tech text-[#f2efe9]">
                        {gymConfig.hours.summary}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-[#232732] bg-[#12141a] px-4 py-3 text-[11px]">
                <span className="font-mono-tech tracking-[0.14em] text-[#8f96a3] uppercase">
                  {gymConfig.location.streetAddress}
                </span>
                <span className="font-mono-tech font-semibold text-[#d97706]">
                  {gymConfig.trust.reviewCount} REVIEWS
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom-Anchored 4-Column Architectural Stat Bar */}
      <div className="relative z-10 border-t border-[#232732] bg-[#12141a]">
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
