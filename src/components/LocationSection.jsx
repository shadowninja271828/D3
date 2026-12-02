'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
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
      className="scroll-mt-20 border-b border-[#262932] bg-[#0d0e11] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.22em] text-[#e11d48] uppercase">
            Location & Timings
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-[#f3efea] uppercase sm:text-5xl">
            VISIT {gymConfig.name} ON COLLEGE ROAD
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9ca3af] sm:text-base">
            Drop in during morning or evening shifts for a floor walk-through or message us on WhatsApp to book a free trial.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Address, Timings & Contact */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-5 rounded-xl border border-[#262932] bg-[#16181d] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] sm:p-7 lg:col-span-6"
          >
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#262932] bg-[#0d0e11] text-[#e11d48]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xs font-bold tracking-widest text-[#e11d48] uppercase">
                  Address
                </h3>
                <p className="mt-1 text-base font-medium text-[#f3efea]">
                  {gymConfig.location.streetAddress}
                </p>
                <p className="mt-0.5 text-xs text-[#9ca3af]">
                  Landmark: {gymConfig.location.landmark}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 border-t border-[#262932] pt-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#262932] bg-[#0d0e11] text-[#e11d48]">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="w-full">
                <h3 className="text-xs font-bold tracking-widest text-[#e11d48] uppercase">
                  Operating Hours
                </h3>
                <dl className="mt-2.5 space-y-2.5 text-sm">
                  {gymConfig.hours.shifts.map((shift) => (
                    <div
                      key={shift.label}
                      className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#262932]/70 pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <dt className="text-[#9ca3af]">
                        {shift.label}{' '}
                        <span className="text-xs text-[#9ca3af]/75">
                          ({shift.days})
                        </span>
                      </dt>
                      <dd className="font-semibold text-[#f3efea]">{shift.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-[#262932] pt-5 sm:flex-row">
              <a
                href={gymConfig.contact.phoneHref}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-md border border-[#262932] bg-[#0d0e11] px-4 py-2.5 text-xs font-bold tracking-wider text-[#f3efea] uppercase transition-colors hover:border-[#e11d48] hover:text-[#e11d48]"
              >
                <Phone className="h-4 w-4 text-[#e11d48]" aria-hidden="true" />
                <span>{gymConfig.contact.phoneDisplay}</span>
              </a>

              <a
                href={trialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-md bg-[#e11d48] px-4 py-2.5 text-xs font-bold tracking-wider text-[#f3efea] uppercase transition-colors hover:bg-[#be123c]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Trial</span>
              </a>
            </div>
          </motion.div>

          {/* Safe Map Fallback Card + Optional Embed */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#262932] bg-[#16181d] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] lg:col-span-6"
          >
            {!showEmbed ? (
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#262932] bg-[#0d0e11] text-[#e11d48]">
                    <Map className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-5 text-xs font-bold tracking-[0.18em] text-[#e11d48] uppercase">
                    {gymConfig.location.coordinatesLabel}
                  </p>
                  <h3 className="font-display mt-1 text-3xl font-bold text-[#f3efea] uppercase">
                    {gymConfig.name} — {gymConfig.location.shortArea}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9ca3af]">
                    Open directions directly in Google Maps for turn-by-turn navigation, street view, and all {gymConfig.trust.reviewCount} member reviews—safe for Instagram and WhatsApp in-app browsers.
                  </p>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={gymConfig.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-md bg-[#e11d48] px-5 py-2.5 text-xs font-bold tracking-wider text-[#f3efea] uppercase transition-colors hover:bg-[#be123c]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setShowEmbed(true)}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[#262932] bg-[#0d0e11] px-5 py-2.5 text-xs font-bold tracking-wider text-[#f3efea] uppercase transition-colors hover:border-[#e11d48]"
                  >
                    <span>Preview Map</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex h-full flex-col">
                <div className="aspect-video w-full flex-1 bg-[#0d0e11]">
                  <iframe
                    title={`${gymConfig.name} location map`}
                    src={gymConfig.location.mapEmbedUrl}
                    className="h-full min-h-[280px] w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#262932] bg-[#16181d] px-5 py-3">
                  <span className="text-xs text-[#9ca3af]">
                    Map blocked in your browser? Open directly:
                  </span>
                  <a
                    href={gymConfig.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold tracking-wider text-[#e11d48] uppercase hover:underline"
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
