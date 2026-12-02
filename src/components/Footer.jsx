import { Instagram, MapPin } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';

export default function Footer() {
  return (
    <footer className="bg-[#0a0b0e] pt-10 pb-24 md:pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-[#232732] pb-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-2xl font-bold tracking-[0.12em] text-[#f2efe9] uppercase">
              {gymConfig.name}
            </p>
            <p className="font-mono-tech mt-1 text-[11px] text-[#8f96a3]">
              {gymConfig.location.streetAddress}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={gymConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#232732] bg-[#12141a] px-4 py-2 text-xs font-semibold text-[#f2efe9] transition-colors hover:border-[#ea580c]"
            >
              <Instagram className="h-4 w-4 text-[#ea580c]" aria-hidden="true" />
              <span>{gymConfig.contact.instagramHandle}</span>
            </a>

            <a
              href={gymConfig.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#232732] bg-[#12141a] px-4 py-2 text-xs font-semibold text-[#f2efe9] transition-colors hover:border-[#d97706]"
            >
              <MapPin className="h-4 w-4 text-[#d97706]" aria-hidden="true" />
              <span>Google Maps</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-[#8f96a3] sm:flex-row sm:items-center">
          <p className="font-mono-tech text-[11px]">
            © {new Date().getFullYear()} {gymConfig.name}. All rights reserved.
          </p>
          <p className="text-[#8f96a3]/80">{gymConfig.demoNotice}</p>
        </div>
      </div>
    </footer>
  );
}
