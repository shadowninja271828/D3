'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Dumbbell, MessageCircle, Star, Zap } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const heroContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.04 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const [heroError, setHeroError] = useState(false);

  const trialUrl = buildWhatsAppUrl(
    gymConfig.contact.whatsappNumber,
    gymConfig.contact.defaultTrialMessage
  );

  const marqueeTags = [...gymConfig.highlightTags, ...gymConfig.highlightTags];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0b0b0d] pt-8 pb-8 sm:pt-14 sm:pb-14"
    >
      {/* Subtle amber ambient glow behind right photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-0 h-[380px] w-[380px] rounded-full bg-[#f59e0b]/10 blur-[120px]"
      />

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
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#262832] bg-[#121318] px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#d1d5db] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#f59e0b]" />
                {gymConfig.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              variants={heroItem}
              className="font-display mt-5 text-[3.5rem] leading-[0.94] tracking-tight text-[#f3f4f6] uppercase sm:text-[4.8rem] lg:text-[5.5rem]"
            >
              <span className="block">{gymConfig.heroLines[0]}</span>
              <span className="block">{gymConfig.heroLines[1]}</span>
              <span className="block text-[#f59e0b]">{gymConfig.heroLines[2]}</span>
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
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#f59e0b] px-7 py-3.5 text-xs font-extrabold tracking-wider text-[#0b0b0d] uppercase shadow-[0_0_24px_rgba(245,158,11,0.22)] transition-colors hover:bg-[#d97706]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Book Free Trial on WhatsApp</span>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#programs"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#2f323e] bg-[#121318] px-7 py-3.5 text-xs font-bold tracking-wider text-[#f3f4f6] uppercase transition-colors hover:border-[#f59e0b] hover:text-[#f59e0b]"
              >
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Column: Tall Framed Real Gym Action Photo + Tilted Outline + Floating Stat Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md lg:col-span-6 lg:max-w-none"
          >
            {/* Subtle tilted amber outline behind photo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 rotate-2 rounded-2xl border border-[#f59e0b]/35"
            />

            <div className="relative overflow-hidden rounded-2xl border border-[#262832] bg-[#121318] shadow-2xl">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#121318] sm:aspect-[4/4.5]">
                {!heroError ? (
                  <img
                    src={gymConfig.branding.heroImage}
                    alt={gymConfig.branding.heroImageAlt}
                    className="h-full w-full object-cover"
                    onError={() => setHeroError(true)}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#121318] p-6 text-center">
                    <Dumbbell className="h-10 w-10 text-[#f59e0b]" aria-hidden="true" />
                    <span className="font-display text-3xl text-[#f3f4f6] uppercase">
                      {gymConfig.name}
                    </span>
                    <span className="text-xs text-[#9ca3af]">
                      {gymConfig.location.streetAddress}
                    </span>
                  </div>
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0d]/70 via-transparent to-transparent" />
              </div>
            </div>

            {/* Top-Left Floating Shift Badge */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-4 -left-2 z-20 flex items-center gap-3 rounded-xl border border-[#2c2f3b] bg-[#121318]/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md sm:-left-6 sm:top-8"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f59e0b] text-[#0b0b0d]">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="leading-tight">
                <span className="block text-[11px] text-[#9ca3af]">
                  Morning & Evening Shifts
                </span>
                <span className="block text-xs font-bold text-[#f3f4f6] sm:text-sm">
                  {gymConfig.hours.summary}
                </span>
              </div>
            </motion.div>

            {/* Bottom-Right Floating Google Rating Badge */}
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -right-2 -bottom-4 z-20 rounded-xl bg-[#f3f0e8] px-4 py-3 text-[#0b0b0d] shadow-2xl sm:-right-4 sm:-bottom-5 sm:px-5 sm:py-3.5"
            >
              <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-[#52525b] uppercase">
                <Star className="h-3.5 w-3.5 fill-[#f59e0b] text-[#f59e0b]" aria-hidden="true" />
                <span>Google Rating</span>
              </div>
              <div className="font-display mt-0.5 text-3xl leading-none text-[#0b0b0d] sm:text-4xl">
                {gymConfig.trust.googleRating} ★
              </div>
              <p className="mt-1 text-[11px] font-medium text-[#52525b]">
                {gymConfig.trust.reviewCount} verified local reviews
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Angled Highlight Strip (-rotate-1 in #F59E0B) */}
      <div className="relative z-10 mt-14 -rotate-1 overflow-hidden border-y border-[#d97706] bg-[#f59e0b] py-3 sm:mt-20">
        <motion.div
          className="flex w-max items-center gap-7"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        >
          {marqueeTags.map((tag, idx) => (
            <div key={`${tag}-${idx}`} className="flex items-center gap-7">
              <span className="font-display text-lg tracking-wider text-[#0b0b0d] uppercase sm:text-2xl">
                {tag}
              </span>
              <Zap className="h-4 w-4 fill-[#0b0b0d] text-[#0b0b0d]" aria-hidden="true" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
