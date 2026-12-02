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
      className="scroll-mt-20 border-b border-[#272a30] bg-[#101113] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.22em] text-[#dc2626] uppercase">
              Membership Passes
            </p>
            <h2 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-[#efece6] uppercase sm:text-5xl">
              STRAIGHTFORWARD INR FEES. ZERO HIDDEN CHARGES.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9ca3af] sm:text-base">
              Pick a pass below and tap enquire to open a pre-filled WhatsApp message with your selected plan and price.
            </p>
          </div>

          {/* Restrained Monthly / Quarterly Switch */}
          <div className="inline-flex self-start rounded-md border border-[#272a30] bg-[#17191c] p-1 md:self-auto">
            {[
              { id: 'monthly', label: 'Monthly' },
              { id: 'quarterly', label: 'Quarterly (Save up to 17%)' },
            ].map((option) => {
              const active = billing === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setBilling(option.id)}
                  className={`min-h-[40px] rounded px-4 py-1.5 text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#dc2626] text-[#efece6]'
                      : 'text-[#9ca3af] hover:text-[#efece6]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Stacked Horizontal Membership Pass Rows */}
        <div className="mt-10 space-y-4">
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
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`grid grid-cols-1 gap-5 overflow-hidden rounded-xl border border-[#272a30] bg-[#17191c] p-6 lg:grid-cols-12 lg:items-center lg:gap-6 lg:p-7 ${
                  plan.popular ? 'border-l-4 border-l-[#dc2626]' : ''
                }`}
              >
                {/* Plan Title & Subtitle */}
                <div className="min-w-0 lg:col-span-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-3xl font-extrabold tracking-wide text-[#efece6] uppercase">
                      {plan.name}
                    </h3>
                    {plan.popular && (
                      <span className="rounded border border-[#dc2626]/40 bg-[#dc2626]/15 px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-[#dc2626] uppercase">
                        Most Chosen
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm text-[#9ca3af]">{plan.tagline}</p>
                </div>

                {/* Feature Checklist */}
                <ul className="min-w-0 space-y-2 border-y border-[#272a30] py-4 lg:col-span-4 lg:border-x lg:border-y-0 lg:px-6 lg:py-0">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-[#efece6]/90"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#dc2626]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Price & Billing Note */}
                <div className="min-w-0 lg:col-span-2">
                  <div className="flex flex-wrap items-baseline gap-1">
                    <span className="font-display text-4xl font-extrabold tracking-tight text-[#efece6]">
                      {tier.price}
                    </span>
                    <span className="text-xs font-medium text-[#9ca3af]">
                      {tier.suffix}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-snug text-[#9ca3af]">
                    {tier.note}
                  </p>
                </div>

                {/* WhatsApp CTA Button */}
                <div className="flex min-w-0 lg:col-span-3 lg:justify-end">
                  <a
                    href={enquireUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold tracking-wide whitespace-nowrap uppercase transition-colors lg:w-auto ${
                      plan.popular
                        ? 'bg-[#dc2626] text-[#efece6] hover:bg-[#b91c1c]'
                        : 'border border-[#272a30] bg-[#101113] text-[#efece6] hover:border-[#dc2626] hover:text-[#dc2626]'
                    }`}
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
