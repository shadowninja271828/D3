'use client';

import { useState } from 'react';
import { ArrowDownRight, Clock, MapPin, MessageCircle, Star } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function Hero() {
  const [heroError, setHeroError] = useState(false);

  const trialUrl = buildWhatsAppUrl(
    gymConfig.contact.whatsappNumber,
    gymConfig.contact.defaultTrialMessage
  );

  return (
    <section className="relative border-b border-[#272c38] bg-[#0f1115]">
      <div className="mx-auto max-w-6xl px-4 pt-8 pb-10 sm:px-6 sm:pt-14 sm:pb-14 lg:pt-16 lg:pb-16">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#272c38] bg-[#161920] px-3.5 py-1.5 text-xs font-medium text-[#d97706]">
              <Star className="h-3.5 w-3.5 fill-[#d97706] text-[#d97706]" aria-hidden="true" />
              <span>
                {gymConfig.trust.googleRating} ★ on Google ({gymConfig.trust.reviewCount} reviews)
              </span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-[#f3f4f6] sm:text-5xl lg:leading-[1.1]">
              {gymConfig.name}
              <span className="mt-1 block text-lg font-semibold text-[#ea580c] sm:text-xl">
                {gymConfig.localName} · {gymConfig.location.shortArea}
              </span>
            </h1>

            <p className="mt-4 text-base font-medium leading-relaxed text-[#f3f4f6]/90 sm:text-lg">
              {gymConfig.tagline}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[#9ca3af] sm:text-base">
              {gymConfig.heroDescription}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={trialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#ea580c] px-6 py-3 text-sm font-semibold text-[#f3f4f6] transition-colors hover:bg-[#c2410c]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Book Free Trial on WhatsApp</span>
              </a>

              <a
                href="#plans"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#272c38] bg-[#161920] px-6 py-3 text-sm font-semibold text-[#f3f4f6] transition-colors hover:border-[#d97706] hover:bg-[#1d212b]"
              >
                <span>View Plans</span>
                <ArrowDownRight className="h-4 w-4 text-[#d97706]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#272c38] bg-[#161920] shadow-2xl">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#161920]">
                {!heroError ? (
                  <img
                    src={gymConfig.branding.heroImage}
                    alt={gymConfig.branding.heroImageAlt}
                    className="h-full w-full object-cover"
                    onError={() => setHeroError(true)}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                    <span className="text-xl font-bold uppercase tracking-wider text-[#ea580c]">
                      {gymConfig.name}
                    </span>
                    <span className="text-sm text-[#9ca3af]">
                      {gymConfig.location.streetAddress}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between border-t border-[#272c38] bg-[#161920] px-4 py-3 text-xs text-[#9ca3af]">
                <span>Strength · Cardio · Floor Coaching</span>
                <span className="font-medium text-[#d97706]">Open till 11:30 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Strip */}
        <div className="mt-10 grid gap-3 rounded-xl border border-[#272c38] bg-[#161920] p-4 sm:grid-cols-3 sm:gap-4 sm:p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1d212b] text-[#d97706]">
              <Star className="h-5 w-5 fill-[#d97706]" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#f3f4f6]">
                {gymConfig.trust.googleRating} ★ on Google
              </p>
              <p className="text-xs text-[#9ca3af]">
                Rated across {gymConfig.trust.reviewCount} local member reviews
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1d212b] text-[#ea580c]">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#f3f4f6]">
                Morning & Evening Shifts
              </p>
              <p className="text-xs text-[#9ca3af]">
                5:30 AM – 11:30 AM & 4:00 PM – 11:30 PM
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1d212b] text-[#ea580c]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#f3f4f6]">
                {gymConfig.location.shortArea}
              </p>
              <p className="text-xs text-[#9ca3af]">
                {gymConfig.location.landmark}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
