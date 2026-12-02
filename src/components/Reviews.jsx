'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Star } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="scroll-mt-20 border-b border-[#232732] bg-[#0a0b0e] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#232732] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.22em] text-[#d97706] uppercase">
              03 // MEMBER PROOF
            </p>
            <h2 className="font-display mt-2 text-4xl font-bold tracking-tight text-[#f2efe9] uppercase sm:text-5xl">
              {gymConfig.trust.googleRating} ★ ACROSS{' '}
              <span className="text-[#ea580c]">{gymConfig.trust.reviewCount} REVIEWS.</span>
            </h2>
          </div>

          <a
            href={gymConfig.location.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 border border-[#232732] bg-[#12141a] px-5 py-2.5 text-xs font-bold tracking-[0.14em] text-[#f2efe9] uppercase transition-colors hover:border-[#d97706] hover:text-[#d97706]"
          >
            <span>Read All Reviews on Google Maps</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Editorial Summary Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mt-8 border-l-2 border-[#ea580c] bg-[#12141a] px-5 py-4"
        >
          <p className="text-sm leading-relaxed text-[#d1d5db] sm:text-base">
            {gymConfig.trust.reviewSummaryText}
          </p>
        </motion.div>

        {/* Hairline 3-Column Review Grid */}
        <div className="mt-6 grid border border-[#232732] md:grid-cols-3 md:divide-x md:divide-[#232732]">
          {gymConfig.reviews.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between border-b border-[#232732] bg-[#0a0b0e] p-6 last:border-b-0 md:border-b-0"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#d97706]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="h-3.5 w-3.5 fill-[#d97706] text-[#d97706]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#f2efe9]/90">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-[#232732] pt-4">
                <p className="font-display text-base font-semibold tracking-wide text-[#f2efe9] uppercase">
                  {review.author}
                </p>
                <p className="font-mono-tech mt-0.5 text-[11px] text-[#8f96a3]">
                  {review.context}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
