'use client';

import { useState } from 'react';
import { Clock, ExternalLink, Map, MapPin, MessageCircle, Phone } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function LocationSection() {
  const [showEmbed, setShowEmbed] = useState(false);

  const trialUrl = buildWhatsAppUrl(
    gymConfig.contact.whatsappNumber,
    gymConfig.contact.defaultTrialMessage
  );

  return (
    <section
      id="location"
      className="scroll-mt-20 border-b border-[#272c38] bg-[#12151b] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#d97706]">
            Location & Timings
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#f3f4f6] sm:text-3xl">
            Visit {gymConfig.name} on College Road
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9ca3af] sm:text-base">
            Drop in during morning or evening shifts for a floor walk-through or book a trial slot on WhatsApp.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Address, Timings & Contact */}
          <div className="space-y-5 rounded-xl border border-[#272c38] bg-[#161920] p-6 lg:col-span-6">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1d212b] text-[#ea580c]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-[#f3f4f6]">
                  Address
                </h3>
                <p className="mt-1 text-sm text-[#f3f4f6]/90">
                  {gymConfig.location.streetAddress}
                </p>
                <p className="mt-0.5 text-xs text-[#9ca3af]">
                  Landmark: {gymConfig.location.landmark}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 border-t border-[#272c38] pt-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1d212b] text-[#d97706]">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="w-full">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-[#f3f4f6]">
                  Operating Hours
                </h3>
                <dl className="mt-2 space-y-2 text-sm">
                  {gymConfig.hours.shifts.map((shift) => (
                    <div
                      key={shift.label}
                      className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#272c38]/60 pb-2 last:border-b-0 last:pb-0"
                    >
                      <dt className="text-[#9ca3af]">
                        {shift.label}{' '}
                        <span className="text-xs text-[#9ca3af]/75">
                          ({shift.days})
                        </span>
                      </dt>
                      <dd className="font-medium text-[#f3f4f6]">{shift.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-[#272c38] pt-5 sm:flex-row">
              <a
                href={gymConfig.contact.phoneHref}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg border border-[#272c38] bg-[#1d212b] px-4 py-2.5 text-sm font-semibold text-[#f3f4f6] transition-colors hover:border-[#d97706]"
              >
                <Phone className="h-4 w-4 text-[#d97706]" aria-hidden="true" />
                <span>{gymConfig.contact.phoneDisplay}</span>
              </a>

              <a
                href={trialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#ea580c] px-4 py-2.5 text-sm font-semibold text-[#f3f4f6] transition-colors hover:bg-[#c2410c]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Trial</span>
              </a>
            </div>
          </div>

          {/* Safe Map Fallback Card + Optional Embed */}
          <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#272c38] bg-[#161920] lg:col-span-6">
            {!showEmbed ? (
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#272c38] bg-[#1d212b] text-[#ea580c]">
                    <Map className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#d97706]">
                    {gymConfig.location.coordinatesLabel}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-[#f3f4f6]">
                    {gymConfig.name} — {gymConfig.location.shortArea}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9ca3af]">
                    Open directions directly in Google Maps for live navigation, street view, and all {gymConfig.trust.reviewCount} member reviews—safe for Instagram and WhatsApp in-app browsers.
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={gymConfig.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#ea580c] px-4 py-2.5 text-sm font-semibold text-[#f3f4f6] transition-colors hover:bg-[#c2410c]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setShowEmbed(true)}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#272c38] bg-[#1d212b] px-4 py-2.5 text-sm font-medium text-[#f3f4f6] transition-colors hover:border-[#d97706]"
                  >
                    <span>Preview Map</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex h-full flex-col">
                <div className="aspect-video w-full flex-1 bg-[#0f1115]">
                  <iframe
                    title={`${gymConfig.name} location map`}
                    src={gymConfig.location.mapEmbedUrl}
                    className="h-full min-h-[260px] w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#272c38] bg-[#161920] px-4 py-3">
                  <span className="text-xs text-[#9ca3af]">
                    Map blocked in your browser? Open directly:
                  </span>
                  <a
                    href={gymConfig.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-[#ea580c] hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
