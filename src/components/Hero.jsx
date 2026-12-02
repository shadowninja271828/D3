'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Flame, MessageCircle, Star } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const heroContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const [heroError, setHeroError] = useState(false);

  const trialUrl = buildWhatsAppUrl(
    gymConfig.contact.whatsappNumber,
    gymConfig.contact.defaultTrialMessage
  );

  const marqueeLoop = [...gymConfig.marqueeItems, ...gymConfig.marqueeItems];

  return (
    <section
      id="home"
      className="bg-diagonal-stripes relative overflow-hidden bg-[#0b0c0f] pt-6 pb-8 sm:pt-12 sm:pb-14"
    >
      {/* Subtle warm radial glow behind right hero visual */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-0 h-[420px] w-[420px] rounded-full bg-[#ea580c]/10 blur-[120px]"
      />

      {/* Giant subtle background watermark */}
      <div
        aria-hidden="true"
        className="font-display pointer-events-none absolute inset-x-0 bottom-14 hidden select-none text-center text-[11rem] leading-none tracking-widest text-white/[0.025] uppercase lg:block"
      >
        ROYAL FITNESS
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="show"
            className="lg:col-span-6"
          >
            <motion.div variants={heroItem}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#252934] bg-[#13151b]/90 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#d1d5db] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#f97316] shadow-[0_0_8px_#f97316]" />
                {gymConfig.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              variants={heroItem}
              className="font-display mt-5 text-[3.5rem] leading-[0.94] tracking-tight text-[#f3f4f6] uppercase sm:text-[4.8rem] lg:text-[5.5rem]"
            >
              <span className="block">{gymConfig.heroLines[0]}</span>
              <span className="block">{gymConfig.heroLines[1]}</span>
              <span className="block text-[#f97316]">{gymConfig.heroLines[2]}</span>
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="mt-5 max-w-lg text-sm leading-relaxed text-[#9ca3af] sm:text-base"
            >
              {gymConfig.heroDescription}
            </motion.p>

            <motion.div
              variants={heroItem}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={trialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#f97316] px-7 py-3.5 text-xs font-extrabold tracking-wider text-[#0b0c0f] uppercase shadow-[0_0_24px_rgba(249,115,22,0.28)] transition-colors hover:bg-[#ea580c]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Claim Your Free Trial</span>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#programs"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#2f3543] bg-[#13151b]/80 px-7 py-3.5 text-xs font-bold tracking-wider text-[#f3f4f6] uppercase transition-colors hover:border-[#f97316] hover:text-[#f97316]"
              >
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Column: Editorial Framed Gym Photo + Floating Motion Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md lg:col-span-6 lg:max-w-none"
          >
            {/* Subtle tilted accent outline behind card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 rotate-2 rounded-3xl border border-[#f97316]/30"
            />

            <div className="relative overflow-hidden rounded-3xl border border-[#252934] bg-[#13151b] shadow-2xl">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#13151b] sm:aspect-[4/4.3]">
                {!heroError ? (
                  <img
                    src={gymConfig.branding.heroImage}
                    alt={gymConfig.branding.heroImageAlt}
                    className="h-full w-full object-cover"
                    onError={() => setHeroError(true)}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                    <span className="font-display text-3xl text-[#f97316] uppercase">
                      {gymConfig.name}
                    </span>
                    <span className="text-xs text-[#9ca3af]">
                      {gymConfig.location.streetAddress}
                    </span>
                  </div>
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0c0f]/70 via-transparent to-transparent" />
              </div>
            </div>

            {/* Floating Top-Left Dark Glass Shift Badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-4 -left-2 z-20 flex items-center gap-3 rounded-2xl border border-[#2a2f3d] bg-[#13151b]/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md sm:-left-6 sm:top-8"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f97316] text-[#0b0c0f]">
                <Flame className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="leading-tight">
                <span className="block text-[11px] text-[#9ca3af]">Open Daily</span>
                <span className="block text-xs font-bold text-[#f3f4f6] sm:text-sm">
                  {gymConfig.hours.summary}
                </span>
              </div>
            </motion.div>

            {/* Floating Bottom-Right Warm Cream Contrast Stat Card */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="absolute -right-2 -bottom-4 z-20 rounded-2xl bg-[#f5f1ea] px-4 py-3.5 text-[#0b0c0f] shadow-2xl sm:-right-4 sm:-bottom-5 sm:px-5 sm:py-4"
            >
              <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-[#52525b] uppercase">
                <Star className="h-3.5 w-3.5 fill-[#ea580c] text-[#ea580c]" aria-hidden="true" />
                <span>Google Rating</span>
              </div>
              <div className="font-display mt-0.5 text-3xl leading-none text-[#0b0c0f] sm:text-4xl">
                {gymConfig.trust.googleRating} ★
              </div>
              <p className="mt-1 text-[11px] font-medium text-[#52525b]">
                {gymConfig.trust.reviewCount} local member reviews
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Tilted Full-Width Infinite Animated Marquee Ribbon */}
      <div className="relative z-10 mt-14 -rotate-1 overflow-hidden border-y border-[#ea580c] bg-[#f97316] py-3 sm:mt-20">
        <motion.div
          className="flex w-max items-center gap-8"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        >
          {marqueeLoop.map((label, index) => (
            <div key={`${label}-${index}`} className="flex items-center gap-8">
              <span className="font-display text-lg tracking-wider text-[#0b0c0f] uppercase sm:text-2xl">
                {label}
              </span>
              <span className="text-sm font-black text-[#0b0c0f]/60" aria-hidden="true">
                ✦
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
