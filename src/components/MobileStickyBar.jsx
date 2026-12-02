'use client';

import { motion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function MobileStickyBar() {
  const trialUrl = buildWhatsAppUrl(
    gymConfig.contact.whatsappNumber,
    gymConfig.contact.defaultTrialMessage
  );

  return (
    <>
      {/* Mobile Bottom Sticky Bar (<768px) */}
      <div
        className="fixed right-0 bottom-0 left-0 z-50 border-t border-[#262932] bg-[#0d0e11]/95 px-3 py-2.5 backdrop-blur-md md:hidden"
        role="region"
        aria-label="Quick contact actions"
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={gymConfig.contact.phoneHref}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[#262932] bg-[#16181d] px-3 py-2.5 text-xs font-bold tracking-wider text-[#f3efea] uppercase transition-colors hover:border-[#e11d48]"
          >
            <Phone className="h-4 w-4 text-[#e11d48]" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <a
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#e11d48] px-3 py-2.5 text-xs font-bold tracking-wider text-[#f3efea] uppercase transition-colors hover:bg-[#be123c]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp Trial</span>
          </a>
        </div>
      </div>

      {/* Fixed Bottom-Right Green WhatsApp Button (Desktop >=768px) */}
      <motion.a
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        href={trialUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book free trial on WhatsApp"
        className="fixed right-6 bottom-6 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-[#22c55e] text-[#0d0e11] shadow-[0_10px_30px_rgba(34,197,94,0.3)] transition-colors hover:bg-[#16a34a] md:flex"
      >
        <MessageCircle className="h-7 w-7 fill-current" aria-hidden="true" />
      </motion.a>
    </>
  );
}
