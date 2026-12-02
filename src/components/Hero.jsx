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
      className="relative flex min-h-[82dvh] flex-col justify-between overflow-hidden border-b border-[#262932] bg-[#0d0e11]"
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
          <div className="h-full w-full bg-[#16181d]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0e11] via-[#0d0e11]/88 to-[#0d0e11]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e11] via-transparent to-[#0d0e11]/50" />
      </div>

      {/* Main Left-Aligned Editorial Headline Block */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-xs font-bold tracking-[0.22em] text-[#e11d48] uppercase"
          >
            {gymConfig.name} · {gymConfig.location.shortArea}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="font-display mt-3 text-5xl leading-[0.94] font-extrabold tracking-tight text-[#f3efea] uppercase sm:text-7xl lg:text-[5.25rem]"
          >
            {gymConfig.heroHeadline.lead}{' '}
            <span className="text-[#e11d48]">{gymConfig.heroHeadline.accent}</span>{' '}
            <span className="block">{gymConfig.heroHeadline.tail}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#9ca3af] sm:text-lg"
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
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-md bg-[#e11d48] px-6 py-3.5 text-sm font-bold tracking-wide text-[#f3efea] uppercase transition-colors hover:bg-[#be123c]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Book Free Trial on WhatsApp</span>
            </a>

            <a
              href={gymConfig.contact.phoneHref}
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-md border border-[#f3efea]/25 bg-[#16181d]/70 px-6 py-3.5 text-sm font-bold tracking-wide text-[#f3efea] uppercase shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-sm transition-colors hover:border-[#e11d48] hover:text-[#e11d48]"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call {gymConfig.contact.phoneDisplay}</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom-Anchored 3-Column Horizontal Divider Strip */}
      <div className="relative z-10 border-t border-[#262932] bg-[#0d0e11]/92 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl divide-y divide-[#262932] md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="flex items-start gap-3.5 px-4 py-4 sm:px-6 sm:py-5">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#e11d48]" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold tracking-widest text-[#9ca3af] uppercase">
                Morning & Evening Hours
              </p>
              <p className="mt-1 text-sm font-semibold text-[#f3efea]">
                {gymConfig.hours.summary}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 px-4 py-4 sm:px-6 sm:py-5">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#e11d48]" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold tracking-widest text-[#9ca3af] uppercase">
                Location Landmark
              </p>
              <p className="mt-1 text-sm font-semibold text-[#f3efea]">
                {gymConfig.location.shortArea} · {gymConfig.location.landmark}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 px-4 py-4 sm:px-6 sm:py-5">
            <Star
              className="mt-0.5 h-5 w-5 shrink-0 fill-[#d4af37] text-[#d4af37]"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-bold tracking-widest text-[#9ca3af] uppercase">
                Google Rating
              </p>
              <p className="mt-1 text-sm font-semibold text-[#f3efea]">
                <span className="text-[#d4af37]">{gymConfig.trust.googleRating} ★</span>{' '}
                ({gymConfig.trust.reviewCount} verified reviews)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
