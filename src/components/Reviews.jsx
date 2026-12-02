'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Star } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeReview = gymConfig.reviews[activeIndex] || gymConfig.reviews[0];

  const trialUrl = buildWhatsAppUrl(
    gymConfig.contact.whatsappNumber,
    gymConfig.contact.defaultTrialMessage
  );

  return (
    <>
      {/* MEMBER STORIES — PROOF LIVES IN THE WORK. (Figma Screenshot 4) */}
      <section
        id="reviews"
        className="scroll-mt-20 border-b border-white/[0.08] bg-[#070708] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column */}
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-[0.24em] text-[#f97316] uppercase">
                Member Stories
              </p>
              <h2 className="font-display mt-3 text-5xl leading-[0.94] font-extrabold tracking-tight text-[#f3f4f6] uppercase sm:text-6xl">
                PROOF LIVES
                <span className="block">
                  IN THE <span className="text-[#f97316]">WORK.</span>
                </span>
              </h2>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                {gymConfig.reviews.map((rev, idx) => (
                  <button
                    key={rev.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View review by ${rev.author}`}
                    className={`min-h-[40px] min-w-[44px] border px-3 text-xs font-bold tracking-wider transition-colors ${
                      idx === activeIndex
                        ? 'border-[#f97316] bg-[#f97316] text-[#070708]'
                        : 'border-white/[0.12] bg-[#0f1013] text-[#9ca3af] hover:border-[#f97316]/60 hover:text-[#f3f4f6]'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>

              <a
                href={gymConfig.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#9ca3af] uppercase transition-colors hover:text-[#f97316]"
              >
                <span>
                  Read All {gymConfig.trust.reviewCount} Reviews on Google Maps
                </span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Right Column with Thin Vertical Accent Divider */}
            <div className="border-t border-[#f97316]/40 pt-8 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeReview.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                >
                  <div
                    className="flex items-center gap-1.5 text-[#f59e0b]"
                    aria-label={`${activeReview.rating} out of 5 stars`}
                  >
                    {Array.from({ length: activeReview.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#f59e0b] text-[#f59e0b]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <blockquote className="mt-6 text-xl leading-relaxed font-normal text-[#f3f4f6]/95 sm:text-2xl">
                    &ldquo;{activeReview.text}&rdquo;
                  </blockquote>

                  <div className="mt-8 flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-[#15171c] text-xs font-bold tracking-wider text-[#f97316]">
                      {activeReview.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#f3f4f6]">
                        {activeReview.author}
                      </p>
                      <p className="text-xs text-[#9ca3af]">
                        {activeReview.context}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* DRAMATIC DARK FEATURE CTA PANEL — YOUR FIRST SESSION IS ON US. */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#0c0c0e] py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[320px] w-[620px] -translate-x-1/2 rounded-full bg-[#ea580c]/12 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#f97316]/60 to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-5xl leading-[0.92] font-extrabold tracking-tight text-[#f3f4f6] uppercase sm:text-7xl">
                YOUR FIRST SESSION
                <span className="block text-[#f97316]">IS ON US.</span>
              </h2>
              <p className="mt-4 max-w-lg text-sm text-[#9ca3af] sm:text-base">
                Walk in at {gymConfig.location.shortArea} or reserve a free coached trial on WhatsApp.
              </p>
            </div>

            <a
              href={trialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[54px] shrink-0 items-center justify-center gap-2.5 bg-[#f97316] px-8 py-4 text-xs font-extrabold tracking-[0.16em] text-[#070708] uppercase transition-colors hover:bg-[#ea580c]"
            >
              <span>Book Your Free Session</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
