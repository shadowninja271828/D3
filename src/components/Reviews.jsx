'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Star } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="scroll-mt-20 border-b border-[#272a30] bg-[#101113] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.22em] text-[#dc2626] uppercase">
              Member Reviews
            </p>
            <h2 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-[#efece6] uppercase sm:text-5xl">
              {gymConfig.trust.googleRating} ★ ACROSS {gymConfig.trust.reviewCount} GOOGLE REVIEWS
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9ca3af] sm:text-base">
              {gymConfig.trust.reviewSummaryText}
            </p>
          </div>

          <a
            href={gymConfig.location.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-md border border-[#272a30] bg-[#17191c] px-5 py-2.5 text-xs font-bold tracking-wider text-[#efece6] uppercase transition-colors hover:border-[#dc2626] hover:text-[#dc2626]"
          >
            <span>Read All Reviews on Google Maps</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {gymConfig.reviews.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-xl border border-[#272a30] bg-[#17191c] p-6"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#dc2626]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="h-4 w-4 fill-[#dc2626] text-[#dc2626]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#efece6]/90">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-[#272a30] pt-4">
                <p className="font-display text-lg font-bold tracking-wide text-[#efece6] uppercase">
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
