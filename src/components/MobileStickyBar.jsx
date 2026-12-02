import { MessageCircle, Phone } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function MobileStickyBar() {
  const trialUrl = buildWhatsAppUrl(
    gymConfig.contact.whatsappNumber,
    gymConfig.contact.defaultTrialMessage
  );

  return (
    <div
      className="fixed right-0 bottom-0 left-0 z-50 border-t border-[#272c38] bg-[#0f1115]/95 px-3 py-2.5 backdrop-blur-sm md:hidden"
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={gymConfig.contact.phoneHref}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#272c38] bg-[#161920] px-3 py-2.5 text-sm font-semibold text-[#f3f4f6] transition-colors hover:border-[#d97706]"
        >
          <Phone className="h-4 w-4 text-[#d97706]" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        <a
          href={trialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#ea580c] px-3 py-2.5 text-sm font-semibold text-[#f3f4f6] transition-colors hover:bg-[#c2410c]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp Trial</span>
        </a>
      </div>
    </div>
  );
}
