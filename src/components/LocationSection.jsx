'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, Map, MapPin, MessageCircle, Phone } from 'lucide-react';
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
      className="scroll-mt-20 border-b border-[#232732] bg-[#12141a] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#232732] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.22em] text-[#d97706] uppercase">
              04 // LOCATION & TIMINGS
            </p>
            <h2 className="font-display mt-2 text-4xl font-bold tracking-tight text-[#f2efe9] uppercase sm:text-5xl">
              FIND US ON <span className="text-[#ea580c]">COLLEGE ROAD.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8f96a3]">
            Walk in during morning or evening shifts, or message ahead on WhatsApp for a free floor trial.
          </p>
        </div>

        {/* Architectural Split Blueprint Grid */}
        <div className="mt-10 grid border border-[#232732] bg-[#0a0b0e] lg:grid-cols-12 lg:divide-x lg:divide-[#232732]">
          {/* Left: Address, Shift Timetable & Contact */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-6 p-6 sm:p-8 lg:col-span-6"
          >
            <div className="flex items-start gap-3.5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#ea580c]" aria-hidden="true" />
              <div>
                <h3 className="font-mono-tech text-[11px] tracking-[0.18em] text-[#d97706] uppercase">
                  Street Address
                </h3>
                <p className="mt-1 text-base font-medium text-[#f2efe9]">
                  {gymConfig.location.streetAddress}
                </p>
                <p className="mt-0.5 text-xs text-[#8f96a3]">
                  Landmark: {gymConfig.location.landmark}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 border-t border-[#232732] pt-6">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#d97706]" aria-hidden="true" />
              <div className="w-full">
                <h3 className="font-mono-tech text-[11px] tracking-[0.18em] text-[#d97706] uppercase">
                  Shift Timetable
                </h3>
                <dl className="mt-3 space-y-2.5 text-sm">
                  {gymConfig.hours.shifts.map((shift) => (
                    <div
                      key={shift.label}
                      className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#232732]/70 pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <dt className="text-[#8f96a3]">
                        {shift.label}{' '}
                        <span className="font-mono-tech text-[11px] text-[#8f96a3]/75">
                          ({shift.days})
                        </span>
                      </dt>
                      <dd className="font-mono-tech text-xs font-semibold text-[#f2efe9]">
                        {shift.time}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="grid gap-3 border-t border-[#232732] pt-6 sm:grid-cols-2">
              <a
                href={gymConfig.contact.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#232732] bg-[#12141a] px-4 py-2.5 text-xs font-bold tracking-[0.14em] text-[#f2efe9] uppercase transition-colors hover:border-[#d97706]"
              >
                <Phone className="h-4 w-4 text-[#d97706]" aria-hidden="true" />
                <span>{gymConfig.contact.phoneDisplay}</span>
              </a>

              <a
                href={trialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#ea580c] px-4 py-2.5 text-xs font-bold tracking-[0.14em] text-[#f2efe9] uppercase transition-colors hover:bg-[#c2410c]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Trial</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Safe Map Fallback Card + Optional Embed */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col justify-between border-t border-[#232732] lg:col-span-6 lg:border-t-0"
          >
            {!showEmbed ? (
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#d97706] uppercase">
                      {gymConfig.location.coordinatesLabel}
                    </span>
                    <Map className="h-5 w-5 text-[#ea580c]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-4 text-3xl font-bold tracking-wide text-[#f2efe9] uppercase">
                    {gymConfig.name} — {gymConfig.location.shortArea}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#8f96a3]">
                    Launch direct Google Maps navigation for turn-by-turn directions, street view, and all {gymConfig.trust.reviewCount} member reviews—engineered to work cleanly inside Instagram and WhatsApp in-app browsers.
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={gymConfig.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#ea580c] px-5 py-2.5 text-xs font-bold tracking-[0.14em] text-[#f2efe9] uppercase transition-colors hover:bg-[#c2410c]"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setShowEmbed(true)}
                    className="inline-flex min-h-[48px] items-center justify-center border border-[#232732] bg-[#12141a] px-5 py-2.5 text-xs font-bold tracking-[0.14em] text-[#f2efe9] uppercase transition-colors hover:border-[#d97706]"
                  >
                    Preview Map
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex h-full flex-col">
                <div className="aspect-video w-full flex-1 bg-[#0a0b0e]">
                  <iframe
                    title={`${gymConfig.name} location map`}
                    src={gymConfig.location.mapEmbedUrl}
                    className="h-full min-h-[280px] w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#232732] bg-[#12141a] px-5 py-3">
                  <span className="font-mono-tech text-[11px] text-[#8f96a3]">
                    Map blocked in your browser?
                  </span>
                  <a
                    href={gymConfig.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold tracking-[0.14em] text-[#ea580c] uppercase hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
