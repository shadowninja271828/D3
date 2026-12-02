import { ExternalLink, Star } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="scroll-mt-20 border-b border-[#272c38] bg-[#0f1115] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#d97706]">
              Member Reviews
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#f3f4f6] sm:text-3xl">
              {gymConfig.trust.googleRating} ★ rated across {gymConfig.trust.reviewCount} Google reviews
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9ca3af] sm:text-base">
              {gymConfig.trust.reviewSummaryText}
            </p>
          </div>

          <a
            href={gymConfig.location.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg border border-[#272c38] bg-[#161920] px-4 py-2.5 text-sm font-semibold text-[#f3f4f6] transition-colors hover:border-[#d97706] hover:bg-[#1d212b]"
          >
            <span>Read All Reviews on Google Maps</span>
            <ExternalLink className="h-4 w-4 text-[#d97706]" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {gymConfig.reviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-xl border border-[#272c38] bg-[#161920] p-5"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#d97706]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#d97706] text-[#d97706]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#f3f4f6]/90">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              <div className="mt-5 border-t border-[#272c38] pt-3.5">
                <p className="text-sm font-semibold text-[#f3f4f6]">
                  {review.author}
                </p>
                <p className="text-xs text-[#9ca3af]">{review.context}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
