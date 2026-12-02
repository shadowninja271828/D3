'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, MessageCircle, Phone, Star } from 'lucide-react';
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
      className="relative flex min-h-[82dvh] flex-col justify-between overflow-hidden border-b border-[#272a30] bg-[#101113]"
    >
      {/* Full-Width Darkened Real Gym Background Photo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {!heroError ? (
          <img
            src={gymConfig.branding.heroImage}
            alt={gymConfig.branding.heroImageAlt}
            className="h-full w-full object-cover object-center opacity-40"
            onError={() => setHeroError(true)}
          />
        ) : (
          <div className="h-full w-full bg-[#17191c]" />
        )}
        {/* Left-to-right + bottom dark gradient overlay for 100% crisp text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#101113] via-[#101113]/88 to-[#101113]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101113] via-transparent to-[#101113]/50" />
      </div>

      {/* Main Left-Aligned Editorial Headline Block */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-xs font-bold tracking-[0.22em] text-[#dc2626] uppercase"
          >
            {gymConfig.name} · {gymConfig.location.shortArea}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="font-display mt-3 text-5xl leading-[0.94] font-extrabold tracking-tight text-[#efece6] uppercase sm:text-7xl lg:text-[5.25rem]"
          >
            {gymConfig.heroHeadline.lead}{' '}
            <span className="text-[#dc2626]">{gymConfig.heroHeadline.accent}</span>{' '}
            <span className="block">{gymConfig.heroHeadline.tail}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#d1d5db] sm:text-lg"
          >
            {gymConfig.heroPitch}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href={trialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-md bg-[#dc2626] px-6 py-3.5 text-sm font-bold tracking-wide text-[#efece6] uppercase transition-colors hover:bg-[#b91c1c]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Book Free Trial on WhatsApp</span>
            </a>

            <a
              href={gymConfig.contact.phoneHref}
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-md border border-[#efece6]/30 bg-[#101113]/60 px-6 py-3.5 text-sm font-bold tracking-wide text-[#efece6] uppercase backdrop-blur-sm transition-colors hover:border-[#dc2626] hover:text-[#dc2626]"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call {gymConfig.contact.phoneDisplay}</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom-Anchored 3-Column Horizontal Divider Strip */}
      <div className="relative z-10 border-t border-[#272a30] bg-[#101113]/90 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl divide-y divide-[#272a30] md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="flex items-start gap-3.5 px-4 py-4 sm:px-6 sm:py-5">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#dc2626]" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold tracking-widest text-[#9ca3af] uppercase">
                Morning & Evening Hours
              </p>
              <p className="mt-1 text-sm font-semibold text-[#efece6]">
                {gymConfig.hours.summary}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 px-4 py-4 sm:px-6 sm:py-5">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#dc2626]" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold tracking-widest text-[#9ca3af] uppercase">
                Location Landmark
              </p>
              <p className="mt-1 text-sm font-semibold text-[#efece6]">
                {gymConfig.location.shortArea} · {gymConfig.location.landmark}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 px-4 py-4 sm:px-6 sm:py-5">
            <Star
              className="mt-0.5 h-5 w-5 shrink-0 fill-[#dc2626] text-[#dc2626]"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-bold tracking-widest text-[#9ca3af] uppercase">
                Google Rating
              </p>
              <p className="mt-1 text-sm font-semibold text-[#efece6]">
                {gymConfig.trust.googleRating} ★ ({gymConfig.trust.reviewCount} verified reviews)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
