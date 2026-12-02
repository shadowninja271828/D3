import { Check, MessageCircle } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';
import { buildPlanWhatsAppUrl } from '../utils/whatsapp';

export default function PricingPlans() {
  return (
    <section
      id="plans"
      className="scroll-mt-20 border-b border-[#272c38] bg-[#12151b] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#d97706]">
            Membership Plans
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#f3f4f6] sm:text-3xl">
            Straightforward local pricing in INR
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9ca3af] sm:text-base">
            Pick a plan and tap enquire to open a pre-filled WhatsApp message with the exact plan and fee.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {gymConfig.plans.map((plan) => {
            const enquireUrl = buildPlanWhatsAppUrl(
              gymConfig.contact.whatsappNumber,
              gymConfig.name,
              plan
            );

            return (
              <article
                key={plan.id}
                className={`flex flex-col justify-between rounded-xl border p-6 ${
                  plan.featured
                    ? 'border-[#ea580c] bg-[#161920]'
                    : 'border-[#272c38] bg-[#161920]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-[#f3f4f6]">
                      {plan.name}
                    </h3>
                    <span className="text-xs font-medium text-[#d97706]">
                      {plan.duration}
                    </span>
                  </div>

                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold tracking-tight text-[#f3f4f6]">
                      {plan.price}
                    </span>
                    <span className="text-xs text-[#9ca3af]">
                      ({plan.effectiveMonthly})
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-[#9ca3af]">{plan.summary}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#272c38] pt-5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-[#f3f4f6]/90"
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

                <a
                  href={enquireUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                    plan.featured
                      ? 'bg-[#ea580c] text-[#f3f4f6] hover:bg-[#c2410c]'
                      : 'border border-[#272c38] bg-[#1d212b] text-[#f3f4f6] hover:border-[#ea580c] hover:bg-[#242936]'
                  }`}
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
