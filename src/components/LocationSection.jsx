'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, ExternalLink, Map, MapPin, Phone } from 'lucide-react';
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
      className="scroll-mt-20 border-b border-white/[0.08] bg-[#070708] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.24em] text-[#f97316] uppercase">
            Location & Timings
          </p>
          <h2 className="font-display mt-3 text-4xl leading-[0.95] font-extrabold tracking-tight text-[#f3f4f6] uppercase sm:text-6xl">
            FIND US ON <span className="text-[#f97316]">COLLEGE ROAD.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#9ca3af] sm:text-base">
            Drop in during morning or evening shifts for a floor walk-through or book your trial on WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Address, Timings & Contact */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-6 border border-white/[0.08] bg-[#0f1013] p-6 sm:p-8 lg:col-span-6"
          >
            <div className="flex items-start gap-3.5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#f97316]" aria-hidden="true" />
              <div>
                <h3 className="text-xs font-bold tracking-[0.18em] text-[#f97316] uppercase">
                  Address
                </h3>
                <p className="mt-1.5 text-base font-medium text-[#f3f4f6]">
                  {gymConfig.location.streetAddress}
                </p>
                <p className="mt-0.5 text-xs text-[#9ca3af]">
                  Landmark: {gymConfig.location.landmark}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 border-t border-white/[0.08] pt-6">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#f97316]" aria-hidden="true" />
              <div className="w-full">
                <h3 className="text-xs font-bold tracking-[0.18em] text-[#f97316] uppercase">
                  Operating Hours
                </h3>
                <dl className="mt-3 space-y-2.5 text-sm">
                  {gymConfig.hours.shifts.map((shift) => (
                    <div
                      key={shift.label}
                      className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/[0.06] pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <dt className="text-[#9ca3af]">
                        {shift.label}{' '}
                        <span className="text-xs text-[#6b7280]">({shift.days})</span>
                      </dt>
                      <dd className="font-semibold text-[#f3f4f6]">{shift.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-white/[0.08] pt-6 sm:flex-row">
              <a
                href={gymConfig.contact.phoneHref}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 border border-white/[0.14] bg-transparent px-4 py-2.5 text-xs font-bold tracking-[0.14em] text-[#f3f4f6] uppercase transition-colors hover:border-[#f97316] hover:text-[#f97316]"
              >
                <Phone className="h-4 w-4 text-[#f97316]" aria-hidden="true" />
                <span>{gymConfig.contact.phoneDisplay}</span>
              </a>

              <a
                href={trialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#f97316] px-4 py-2.5 text-xs font-extrabold tracking-[0.14em] text-[#070708] uppercase transition-colors hover:bg-[#ea580c]"
              >
                <span>WhatsApp Trial</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Safe Map Fallback Card + Optional Embed */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col justify-between overflow-hidden border border-white/[0.08] bg-[#0f1013] lg:col-span-6"
          >
            {!showEmbed ? (
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <Map className="h-6 w-6 text-[#f97316]" aria-hidden="true" />
                  <p className="mt-5 text-xs font-bold tracking-[0.2em] text-[#f97316] uppercase">
                    {gymConfig.location.coordinatesLabel}
                  </p>
                  <h3 className="font-display mt-2 text-3xl font-extrabold text-[#f3f4f6] uppercase">
                    {gymConfig.name} — {gymConfig.location.shortArea}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9ca3af]">
                    Open directions directly in Google Maps for live navigation, street view, and all {gymConfig.trust.reviewCount} member reviews—safe for Instagram and WhatsApp in-app browsers.
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={gymConfig.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#f97316] px-5 py-2.5 text-xs font-extrabold tracking-[0.14em] text-[#070708] uppercase transition-colors hover:bg-[#ea580c]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setShowEmbed(true)}
                    className="inline-flex min-h-[48px] items-center justify-center border border-white/[0.14] bg-transparent px-5 py-2.5 text-xs font-bold tracking-[0.14em] text-[#f3f4f6] uppercase transition-colors hover:border-[#f97316] hover:text-[#f97316]"
                  >
                    Preview Map
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex h-full flex-col">
                <div className="aspect-video w-full flex-1 bg-[#070708]">
                  <iframe
                    title={`${gymConfig.name} location map`}
                    src={gymConfig.location.mapEmbedUrl}
                    className="h-full min-h-[280px] w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-[#0f1013] px-5 py-3">
                  <span className="text-xs text-[#9ca3af]">
                    Map blocked in your browser? Open directly:
                  </span>
                  <a
                    href={gymConfig.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#f97316] uppercase hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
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
