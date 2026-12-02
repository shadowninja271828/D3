'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function Facilities() {
  const [quoteImgError, setQuoteImgError] = useState(false);

  return (
    <>
      {/* WAYS TO TRAIN — WORK WITH INTENT. */}
      <section
        id="programs"
        className="scroll-mt-20 border-b border-white/[0.08] bg-[#070708] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.24em] text-[#f97316] uppercase">
                Ways to Train
              </p>
              <h2 className="font-display mt-3 text-5xl leading-[0.92] font-extrabold tracking-tight text-[#f3f4f6] uppercase sm:text-7xl">
                WORK WITH
                <span className="block text-[#f97316]">INTENT.</span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pb-2">
              <p className="text-sm leading-relaxed text-[#9ca3af] sm:text-base">
                Training isn&apos;t one-size-fits-all. Choose the discipline that meets you where you are and takes you where you want to go.
              </p>
            </div>
          </div>

          {/* 3 Tall Minimal Editorial Discipline Cards */}
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {gymConfig.trainingWays.map((item, idx) => {
              const exploreUrl = buildWhatsAppUrl(
                gymConfig.contact.whatsappNumber,
                `Hi ${gymConfig.name}, I would like to explore ${item.title} and book a free trial session.`
              );

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group flex min-h-[360px] flex-col justify-between border border-white/[0.08] bg-[#0f1013] p-7 transition-colors duration-300 hover:border-[#f97316]/55 hover:bg-[#131419]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-[#6b7280]">
                      {item.number}
                    </span>
                    <span className="border border-[#f97316]/30 bg-[#070708] px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#f97316] uppercase">
                      {item.tag}
                    </span>
                  </div>

                  <div className="mt-16">
                    <h3 className="font-display text-3xl leading-[0.98] font-extrabold tracking-wide text-[#f3f4f6] uppercase sm:text-4xl">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#9ca3af]">
                      {item.description}
                    </p>

                    <a
                      href={exploreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-8 inline-flex min-h-[44px] items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#f3f4f6] uppercase transition-colors group-hover:text-[#f97316]"
                    >
                      <span>Explore Training</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* THE ROYAL FITNESS STANDARD — Full-Bleed Quote Feature */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#070708] py-24 sm:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          {!quoteImgError ? (
            <img
              src={gymConfig.branding.quoteImage}
              alt={gymConfig.branding.quoteImageAlt}
              loading="lazy"
              className="h-full w-full object-cover object-center opacity-25"
              onError={() => setQuoteImgError(true)}
            />
          ) : (
            <div className="h-full w-full bg-[#0f1013]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#070708] via-[#070708]/85 to-[#070708]/55" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <p className="text-xs font-bold tracking-[0.24em] text-[#f97316] uppercase">
              {gymConfig.standardQuote.eyebrow}
            </p>

            <blockquote className="font-display mt-5 text-4xl leading-[0.98] font-extrabold tracking-tight text-[#f3f4f6] uppercase sm:text-6xl">
              &ldquo;{gymConfig.standardQuote.quote}&rdquo;
            </blockquote>

            <div className="mt-9 border-l-2 border-[#f97316] pl-4">
              <p className="text-xs font-bold tracking-[0.18em] text-[#f3f4f6] uppercase">
                {gymConfig.standardQuote.author}
              </p>
              <p className="mt-1 text-xs text-[#9ca3af]">
                {gymConfig.standardQuote.role}
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
