'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, MapPin, Phone, Star } from 'lucide-react';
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
      className="relative flex min-h-[84dvh] flex-col justify-between overflow-hidden border-b border-white/[0.08] bg-[#070708]"
    >
      {/* Full-Bleed Darkened Real Gym Photo + Subtle Flame Atmospheric Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {!heroError ? (
          <img
            src={gymConfig.branding.heroImage}
            alt={gymConfig.branding.heroImageAlt}
            className="h-full w-full object-cover object-center opacity-35"
            onError={() => setHeroError(true)}
          />
        ) : (
          <div className="h-full w-full bg-[#0f1013]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070708] via-[#070708]/88 to-[#070708]/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-transparent to-[#070708]/60" />
        <div className="absolute -right-20 top-1/4 h-[420px] w-[420px] rounded-full bg-[#ea580c]/12 blur-[140px]" />
      </div>

      {/* Left-Aligned Monumental Editorial Copy */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-xs font-bold tracking-[0.24em] text-[#f97316] uppercase"
          >
            {gymConfig.name} · {gymConfig.location.shortArea}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="font-display mt-4 text-5xl leading-[0.92] font-extrabold tracking-tight text-[#f3f4f6] uppercase sm:text-7xl lg:text-[5.5rem]"
          >
            {gymConfig.heroHeadline.lead}
            <span className="mt-1 block text-[#f97316]">
              {gymConfig.heroHeadline.accent}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#9ca3af] sm:text-lg"
          >
            {gymConfig.heroPitch}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href={trialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 bg-[#f97316] px-7 py-3.5 text-xs font-extrabold tracking-[0.16em] text-[#070708] uppercase transition-colors hover:bg-[#ea580c]"
            >
              <span>Book Your Free Session</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={gymConfig.contact.phoneHref}
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 border border-white/20 bg-[#0f1013]/70 px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-[#f3f4f6] uppercase backdrop-blur-sm transition-colors hover:border-[#f97316] hover:text-[#f97316]"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call {gymConfig.contact.phoneDisplay}</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom 3-Column Hairline Strip */}
      <div className="relative z-10 border-t border-white/[0.08] bg-[#070708]/90 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl divide-y divide-white/[0.08] md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="flex items-start gap-3.5 px-4 py-4 sm:px-6 sm:py-5">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#f97316]" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#9ca3af] uppercase">
                Operating Hours
              </p>
              <p className="mt-1 text-sm font-semibold text-[#f3f4f6]">
                {gymConfig.hours.summary}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 px-4 py-4 sm:px-6 sm:py-5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f97316]" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#9ca3af] uppercase">
                Location
              </p>
              <p className="mt-1 text-sm font-semibold text-[#f3f4f6]">
                {gymConfig.location.shortArea} · {gymConfig.location.landmark}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 px-4 py-4 sm:px-6 sm:py-5">
            <Star
              className="mt-0.5 h-4 w-4 shrink-0 fill-[#f59e0b] text-[#f59e0b]"
              aria-hidden="true"
            />
            <div>
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#9ca3af] uppercase">
                Member Rating
              </p>
              <p className="mt-1 text-sm font-semibold text-[#f3f4f6]">
                <span className="text-[#f59e0b]">{gymConfig.trust.googleRating} ★</span>{' '}
                ({gymConfig.trust.reviewCount} Google reviews)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
