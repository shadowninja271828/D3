'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Star } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="scroll-mt-20 border-b border-[#252934] bg-[#0b0c0f] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-[#f97316] uppercase">
              <span className="h-[2px] w-7 bg-[#f97316]" aria-hidden="true" />
              <span>Member Reviews</span>
            </div>
            <h2 className="font-display mt-3 text-4xl leading-none text-[#f3f4f6] uppercase sm:text-6xl">
              RATED <span className="text-[#f97316]">{gymConfig.trust.googleRating} ★</span> BY {gymConfig.trust.reviewCount} MEMBERS.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#9ca3af] sm:text-base">
              {gymConfig.trust.reviewSummaryText}
            </p>
          </motion.div>

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href={gymConfig.location.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full border border-[#2f3543] bg-[#13151b] px-5 py-2.5 text-xs font-bold tracking-wider text-[#f3f4f6] uppercase transition-colors hover:border-[#f97316] hover:text-[#f97316]"
          >
            <span>Read All Reviews on Google Maps</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </motion.a>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {gymConfig.reviews.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="flex flex-col justify-between rounded-2xl border border-[#252934] bg-[#13151b] p-6 transition-colors hover:border-[#f97316]/50"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#eab308]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="h-4 w-4 fill-[#eab308] text-[#eab308]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#e5e7eb]">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-[#252934] pt-4">
                <p className="text-sm font-bold text-[#f3f4f6]">
                  {review.author}
                </p>
                <p className="text-xs text-[#9ca3af]">{review.context}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
