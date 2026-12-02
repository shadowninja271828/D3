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
      className="scroll-mt-20 border-b border-[#252934] bg-[#0e1015] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-[#f97316] uppercase">
            <span className="h-[2px] w-7 bg-[#f97316]" aria-hidden="true" />
            <span>Location & Timings</span>
          </div>
          <h2 className="font-display mt-3 text-4xl leading-none text-[#f3f4f6] uppercase sm:text-6xl">
            VISIT US ON <span className="text-[#f97316]">COLLEGE ROAD.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#9ca3af] sm:text-base">
            Drop in during morning or evening shifts for a floor walk-through or book your free trial slot on WhatsApp.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Address, Timings & Contact */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-5 rounded-3xl border border-[#252934] bg-[#13151b] p-6 sm:p-7 lg:col-span-6"
          >
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1b1e26] text-[#f97316]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xs font-bold tracking-widest text-[#f97316] uppercase">
                  Address
                </h3>
                <p className="mt-1 text-base font-medium text-[#f3f4f6]">
                  {gymConfig.location.streetAddress}
                </p>
                <p className="mt-0.5 text-xs text-[#9ca3af]">
                  Landmark: {gymConfig.location.landmark}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 border-t border-[#252934] pt-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1b1e26] text-[#eab308]">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="w-full">
                <h3 className="text-xs font-bold tracking-widest text-[#eab308] uppercase">
                  Operating Hours
                </h3>
                <dl className="mt-2.5 space-y-2.5 text-sm">
                  {gymConfig.hours.shifts.map((shift) => (
                    <div
                      key={shift.label}
                      className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#252934]/70 pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <dt className="text-[#9ca3af]">
                        {shift.label}{' '}
                        <span className="text-xs text-[#9ca3af]/75">
                          ({shift.days})
                        </span>
                      </dt>
                      <dd className="font-semibold text-[#f3f4f6]">{shift.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-[#252934] pt-5 sm:flex-row">
              <a
                href={gymConfig.contact.phoneHref}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border border-[#2f3543] bg-[#1b1e26] px-5 py-2.5 text-xs font-bold tracking-wider text-[#f3f4f6] uppercase transition-colors hover:border-[#f97316]"
              >
                <Phone className="h-4 w-4 text-[#f97316]" aria-hidden="true" />
                <span>{gymConfig.contact.phoneDisplay}</span>
              </a>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={trialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#f97316] px-5 py-2.5 text-xs font-extrabold tracking-wider text-[#0b0c0f] uppercase transition-colors hover:bg-[#ea580c]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Trial</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Safe Map Fallback Card + Optional Embed */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#252934] bg-[#13151b] lg:col-span-6"
          >
            {!showEmbed ? (
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f97316] text-[#0b0c0f]">
                    <Map className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-5 text-xs font-bold tracking-[0.18em] text-[#f97316] uppercase">
                    {gymConfig.location.coordinatesLabel}
                  </p>
                  <h3 className="font-display mt-1 text-3xl text-[#f3f4f6] uppercase">
                    {gymConfig.name} — {gymConfig.location.shortArea}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9ca3af]">
                    Open directions directly in Google Maps for live turn-by-turn navigation, street view, and all {gymConfig.trust.reviewCount} member reviews—100% safe for Instagram and WhatsApp in-app browsers.
                  </p>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={gymConfig.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#f97316] px-5 py-2.5 text-xs font-extrabold tracking-wider text-[#0b0c0f] uppercase transition-colors hover:bg-[#ea580c]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </motion.a>

                  <button
                    type="button"
                    onClick={() => setShowEmbed(true)}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#2f3543] bg-[#1b1e26] px-5 py-2.5 text-xs font-bold tracking-wider text-[#f3f4f6] uppercase transition-colors hover:border-[#f97316]"
                  >
                    <span>Preview Map</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex h-full flex-col">
                <div className="aspect-video w-full flex-1 bg-[#0b0c0f]">
                  <iframe
                    title={`${gymConfig.name} location map`}
                    src={gymConfig.location.mapEmbedUrl}
                    className="h-full min-h-[280px] w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#252934] bg-[#13151b] px-5 py-3">
                  <span className="text-xs text-[#9ca3af]">
                    Map blocked in your browser? Open directly:
                  </span>
                  <a
                    href={gymConfig.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold tracking-wider text-[#f97316] uppercase hover:underline"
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
