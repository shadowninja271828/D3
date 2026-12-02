'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, MessageCircle } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';
import { buildPlanWhatsAppUrl } from '../utils/whatsapp';

export default function PricingPlans() {
  const [viewMode, setViewMode] = useState('total');

  return (
    <section
      id="plans"
      className="scroll-mt-20 border-b border-[#252934] bg-[#0e1015] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-display text-4xl leading-[0.98] text-[#f3f4f6] uppercase sm:text-6xl">
            HONEST PRICING.{' '}
            <span className="text-[#f97316]">ZERO HIDDEN FEES.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#9ca3af] sm:text-base">
            No joining-fee traps, no lock-in contracts. Start with a free trial on College Road, then pick the plan that fits.
          </p>

          {/* Interactive Framer Motion Billing View Toggle */}
          <div className="mt-7 inline-flex items-center rounded-full border border-[#252934] bg-[#13151b] p-1.5">
            {[
              { id: 'total', label: 'Full Plan Fee' },
              { id: 'monthly', label: 'Per-Month Breakdown', tag: 'Save up to 22%' },
            ].map((tab) => {
              const active = viewMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setViewMode(tab.id)}
                  className={`relative min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:px-5 ${
                    active ? 'text-[#0b0c0f]' : 'text-[#9ca3af] hover:text-[#f3f4f6]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pricing-toggle-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#f97316]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{tab.label}</span>
                    {tab.tag && (
                      <span
                        className={`hidden text-[11px] font-bold sm:inline ${
                          active ? 'text-[#0b0c0f]/80' : 'text-[#f97316]'
                        }`}
                      >
                        {tab.tag}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-3">
          {gymConfig.plans.map((plan, idx) => {
            const enquireUrl = buildPlanWhatsAppUrl(
              gymConfig.contact.whatsappNumber,
              gymConfig.name,
              plan
            );

            const displayPrice =
              viewMode === 'total' ? plan.price : plan.monthlyEquivalent;
            const displaySuffix =
              viewMode === 'total' ? plan.billingSuffix : '/month';

            return (
              <motion.article
                key={plan.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className={`relative flex flex-col justify-between rounded-3xl border p-7 transition-shadow ${
                  plan.featured
                    ? 'border-[#f97316] bg-[#f97316] text-[#0b0c0f] shadow-[0_20px_60px_rgba(249,115,22,0.22)] md:-my-3 md:py-9'
                    : 'border-[#252934] bg-[#13151b] text-[#f3f4f6]'
                }`}
              >
                {plan.savingsTag && (
                  <span
                    className={`absolute -top-3.5 left-7 rounded-full px-3.5 py-1 text-[10px] font-extrabold tracking-widest uppercase ${
                      plan.featured
                        ? 'bg-[#0b0c0f] text-[#f3f4f6]'
                        : 'border border-[#f97316]/40 bg-[#1b1e26] text-[#f97316]'
                    }`}
                  >
                    {plan.savingsTag}
                  </span>
                )}

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-3xl tracking-wide uppercase">
                      {plan.tierLabel}
                    </h3>
                    <span
                      className={`text-xs font-semibold ${
                        plan.featured ? 'text-[#0b0c0f]/75' : 'text-[#9ca3af]'
                      }`}
                    >
                      {plan.duration}
                    </span>
                  </div>

                  <p
                    className={`mt-1.5 text-sm ${
                      plan.featured ? 'text-[#0b0c0f]/80' : 'text-[#9ca3af]'
                    }`}
                  >
                    {plan.summary}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="font-display text-5xl tracking-tight sm:text-6xl">
                      {displayPrice}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        plan.featured ? 'text-[#0b0c0f]/75' : 'text-[#9ca3af]'
                      }`}
                    >
                      {displaySuffix}
                    </span>
                  </div>

                  <ul
                    className={`mt-6 space-y-3 border-t pt-6 ${
                      plan.featured ? 'border-[#0b0c0f]/15' : 'border-[#252934]'
                    }`}
                  >
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-start gap-2.5 text-sm font-medium ${
                          plan.featured ? 'text-[#0b0c0f]' : 'text-[#e5e7eb]'
                        }`}
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            plan.featured ? 'text-[#0b0c0f]' : 'text-[#f97316]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={enquireUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-keep-dark={plan.featured ? 'true' : undefined}
                  className={`mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-extrabold tracking-wider uppercase transition-colors ${
                    plan.featured
                      ? 'bg-[#0b0c0f] text-[#f3f4f6] hover:bg-[#1b1e26]'
                      : 'border border-[#2f3543] bg-[#1b1e26] text-[#f3f4f6] hover:border-[#f97316] hover:bg-[#f97316] hover:text-[#0b0c0f]'
                  }`}
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </motion.a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
