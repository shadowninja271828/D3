'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';
import { buildPlanWhatsAppUrl } from '../utils/whatsapp';

export default function PricingPlans() {
  const [billing, setBilling] = useState('monthly');

  return (
    <section
      id="plans"
      className="scroll-mt-20 border-b border-white/[0.08] bg-[#070708] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centered Header matching Figma Screenshot 3 */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.24em] text-[#f97316] uppercase">
            Memberships
          </p>
          <h2 className="font-display mt-3 text-5xl leading-[0.94] font-extrabold tracking-tight text-[#f3f4f6] uppercase sm:text-7xl">
            CHOOSE YOUR <span className="text-[#f97316]">LEVEL.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#9ca3af] sm:text-base">
            No contracts. No hidden fees. Just a clear path to becoming stronger than yesterday.
          </p>

          {/* Subtle Monthly / Quarterly Billing Toggle */}
          <div className="mt-7 inline-flex border border-white/[0.1] bg-[#0f1013] p-1">
            {[
              { id: 'monthly', label: 'Monthly' },
              { id: 'quarterly', label: 'Quarterly · Save up to 17%' },
            ].map((option) => {
              const active = billing === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setBilling(option.id)}
                  className={`min-h-[40px] px-4 py-1.5 text-xs font-bold tracking-wider uppercase transition-colors ${
                    active
                      ? 'bg-[#f97316] text-[#070708]'
                      : 'text-[#9ca3af] hover:text-[#f3f4f6]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Dark Layered Membership Cards */}
        <div className="mt-14 grid items-stretch gap-6 md:grid-cols-3">
          {gymConfig.plans.map((plan, idx) => {
            const tier = plan[billing];
            const enquireUrl = buildPlanWhatsAppUrl(
              gymConfig.contact.whatsappNumber,
              gymConfig.name,
              {
                name: `${plan.name} (${billing === 'monthly' ? 'Monthly' : 'Quarterly'})`,
                duration: tier.duration,
                price: `₹${tier.price} ${tier.suffix}`,
              }
            );

            return (
              <motion.article
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`relative flex flex-col justify-between border p-7 transition-colors duration-300 sm:p-8 ${
                  plan.popular
                    ? 'border-[#f97316]/60 bg-gradient-to-b from-[#ea580c]/12 via-[#0f1013] to-[#0f1013] md:-my-4 md:py-10'
                    : 'border-white/[0.08] bg-[#0f1013] hover:border-white/20'
                }`}
              >
                {plan.popular && (
                  <span className="absolute top-0 right-0 bg-[#f97316] px-3.5 py-1.5 text-[10px] font-extrabold tracking-[0.2em] text-[#070708] uppercase">
                    Most Popular
                  </span>
                )}

                <div>
                  <p className="text-xs font-bold tracking-[0.22em] text-[#f3f4f6]/85 uppercase">
                    {plan.name}
                  </p>

                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="text-lg font-semibold text-[#9ca3af]">₹</span>
                    <span className="font-display text-6xl leading-none font-extrabold tracking-tight text-[#f3f4f6]">
                      {tier.price}
                    </span>
                    <span className="text-xs text-[#9ca3af]">{tier.suffix}</span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#9ca3af]">
                    {plan.tagline}
                  </p>

                  <ul className="mt-7 space-y-3.5 border-t border-white/[0.08] pt-7">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm text-[#e5e7eb]"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f97316] text-[#070708]">
                          <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={enquireUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-9 inline-flex min-h-[48px] w-full items-center justify-center gap-2 px-5 py-3 text-xs font-extrabold tracking-[0.16em] uppercase transition-colors ${
                    plan.popular
                      ? 'bg-[#f97316] text-[#070708] hover:bg-[#ea580c]'
                      : 'border border-white/[0.14] bg-transparent text-[#f3f4f6] hover:border-[#f97316] hover:text-[#f97316]'
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
