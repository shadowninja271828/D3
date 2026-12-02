'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';
import { buildPlanWhatsAppUrl } from '../utils/whatsapp';

export default function PricingPlans() {
  return (
    <section
      id="plans"
      className="scroll-mt-20 border-b border-[#232732] bg-[#12141a] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#232732] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.22em] text-[#d97706] uppercase">
              02 // MEMBERSHIP LEDGER
            </p>
            <h2 className="font-display mt-2 text-4xl font-bold tracking-tight text-[#f2efe9] uppercase sm:text-5xl">
              CLEAR INR RATES. <span className="text-[#ea580c]">NO SURPRISES.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8f96a3]">
            Every plan includes full access to strength, cardio, and floor guidance. Tap any plan to enquire directly on WhatsApp.
          </p>
        </div>

        {/* Architectural 3-Column Hairline Ledger */}
        <div className="mt-10 grid border border-[#232732] bg-[#0a0b0e] md:grid-cols-3 md:divide-x md:divide-[#232732]">
          {gymConfig.plans.map((plan, idx) => {
            const enquireUrl = buildPlanWhatsAppUrl(
              gymConfig.contact.whatsappNumber,
              gymConfig.name,
              plan
            );

            const topRuleClass = plan.featured
              ? 'bg-[#ea580c]'
              : idx === 2
              ? 'bg-[#d97706]'
              : 'bg-[#374151]';

            return (
              <motion.article
                key={plan.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.09 }}
                className={`relative flex flex-col justify-between border-b border-[#232732] p-6 last:border-b-0 sm:p-8 md:border-b-0 ${
                  plan.featured ? 'bg-[#12141a]' : 'bg-[#0a0b0e]'
                }`}
              >
                {/* Forged Top Accent Bar */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[3px] ${topRuleClass}`}
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#8f96a3] uppercase">
                      {plan.code}
                    </span>
                    <span className="font-mono-tech text-[11px] font-medium text-[#d97706] uppercase">
                      {plan.duration}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-3xl font-bold tracking-wide text-[#f2efe9] uppercase">
                    {plan.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#8f96a3]">{plan.summary}</p>

                  <div className="mt-6 border-y border-[#232732] py-5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-5xl font-bold tracking-tight text-[#f2efe9]">
                        {plan.price}
                      </span>
                      <span className="font-mono-tech text-xs font-semibold text-[#ea580c]">
                        {plan.effectiveLabel}
                      </span>
                    </div>

                    {/* Effective Monthly Cost Comparison Bar */}
                    <div className="mt-3">
                      <div className="h-1.5 w-full overflow-hidden bg-[#181b23]">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${plan.barPercent}%` }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{ duration: 0.7, delay: 0.15 + idx * 0.1 }}
                          className={`h-full ${topRuleClass}`}
                        />
                      </div>
                      <p className="font-mono-tech mt-1.5 text-[11px] text-[#8f96a3]">
                        {plan.savingsLabel}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-[#d1d5db]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#ea580c]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={enquireUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 inline-flex min-h-[48px] w-full items-center justify-between px-5 py-3 text-xs font-bold tracking-[0.14em] uppercase transition-colors ${
                    plan.featured
                      ? 'bg-[#ea580c] text-[#f2efe9] hover:bg-[#c2410c]'
                      : 'border border-[#232732] bg-[#181b23] text-[#f2efe9] hover:border-[#ea580c] hover:text-[#ea580c]'
                  }`}
                >
                  <span>Enquire on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </motion.a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
