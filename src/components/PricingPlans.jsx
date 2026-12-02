'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, MessageCircle } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';
import { buildPlanWhatsAppUrl } from '../utils/whatsapp';

export default function PricingPlans() {
  const [billing, setBilling] = useState('monthly');

  return (
    <section
      id="plans"
      className="scroll-mt-20 border-b border-[#262832] bg-[#0e0f13] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl leading-[0.98] text-[#f3f4f6] uppercase sm:text-6xl">
            HONEST PRICING.{' '}
            <span className="text-[#f59e0b]">ZERO HIDDEN FEES.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#9ca3af] sm:text-base">
            No joining-fee traps, no lock-in contracts. Start with a free trial on College Road, then pick the plan that fits.
          </p>

          {/* Monthly / Quarterly Billing Toggle */}
          <div className="mt-7 inline-flex items-center rounded-full border border-[#262832] bg-[#121318] p-1.5">
            {[
              { id: 'monthly', label: 'Monthly' },
              { id: 'quarterly', label: 'Quarterly', badge: 'Save up to 17%' },
            ].map((option) => {
              const active = billing === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setBilling(option.id)}
                  className={`relative min-h-[40px] rounded-full px-5 py-2 text-xs font-bold transition-colors ${
                    active ? 'text-[#0b0b0d]' : 'text-[#9ca3af] hover:text-[#f3f4f6]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="billing-toggle-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#f59e0b]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{option.label}</span>
                    {option.badge && (
                      <span
                        className={`text-[11px] font-bold ${
                          active ? 'text-[#0b0b0d]/80' : 'text-[#f59e0b]'
                        }`}
                      >
                        {option.badge}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Pricing Grid with Solid #F59E0B Center Tier */}
        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-3">
          {gymConfig.plans.map((plan, idx) => {
            const tier = plan[billing];
            const enquireUrl = buildPlanWhatsAppUrl(
              gymConfig.contact.whatsappNumber,
              gymConfig.name,
              {
                name: `${plan.name} (${billing === 'monthly' ? 'Monthly' : 'Quarterly'})`,
                duration: tier.duration,
                price: `${tier.price}${tier.suffix}`,
              }
            );

            return (
              <motion.article
                key={plan.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className={`relative flex flex-col justify-between rounded-3xl border p-7 ${
                  plan.featured
                    ? 'border-[#f59e0b] bg-[#f59e0b] text-[#0b0b0d] shadow-[0_20px_50px_rgba(245,158,11,0.2)] md:-my-3 md:py-9'
                    : 'border-[#262832] bg-[#121318] text-[#f3f4f6]'
                }`}
              >
                <div>
                  <h3 className="font-display text-3xl tracking-wide uppercase">
                    {plan.name}
                  </h3>
                  <p
                    className={`mt-1.5 text-sm ${
                      plan.featured ? 'text-[#0b0b0d]/80' : 'text-[#9ca3af]'
                    }`}
                  >
                    {plan.subtitle}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="font-display text-5xl tracking-tight sm:text-6xl">
                      {tier.price}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        plan.featured ? 'text-[#0b0b0d]/75' : 'text-[#9ca3af]'
                      }`}
                    >
                      {tier.suffix}
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-xs font-medium ${
                      plan.featured ? 'text-[#0b0b0d]/75' : 'text-[#9ca3af]'
                    }`}
                  >
                    {tier.note}
                  </p>

                  <ul
                    className={`mt-6 space-y-3 border-t pt-6 ${
                      plan.featured ? 'border-[#0b0b0d]/15' : 'border-[#262832]'
                    }`}
                  >
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-start gap-2.5 text-sm font-medium ${
                          plan.featured ? 'text-[#0b0b0d]' : 'text-[#e5e7eb]'
                        }`}
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            plan.featured ? 'text-[#0b0b0d]' : 'text-[#f59e0b]'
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
                  className={`mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-extrabold tracking-wider uppercase transition-colors ${
                    plan.featured
                      ? 'bg-[#0b0b0d] text-[#f3f4f6] hover:bg-[#1a1c23]'
                      : 'border border-[#2f323e] bg-[#1a1c23] text-[#f3f4f6] hover:border-[#f59e0b] hover:bg-[#f59e0b] hover:text-[#0b0b0d]'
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
