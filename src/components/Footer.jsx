import { Instagram, MapPin } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';

export default function Footer() {
  return (
    <footer className="bg-[#0f1115] pt-10 pb-24 md:pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-[#272c38] pb-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-base font-bold uppercase tracking-wide text-[#f3f4f6]">
              {gymConfig.name}
            </p>
            <p className="mt-1 text-xs text-[#9ca3af]">
              {gymConfig.location.streetAddress}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={gymConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#272c38] bg-[#161920] px-3.5 py-2 text-xs font-medium text-[#f3f4f6] transition-colors hover:border-[#ea580c]"
            >
              <Instagram className="h-4 w-4 text-[#ea580c]" aria-hidden="true" />
              <span>{gymConfig.contact.instagramHandle}</span>
            </a>

            <a
              href={gymConfig.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#272c38] bg-[#161920] px-3.5 py-2 text-xs font-medium text-[#f3f4f6] transition-colors hover:border-[#d97706]"
            >
              <MapPin className="h-4 w-4 text-[#d97706]" aria-hidden="true" />
              <span>Google Maps</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-[#9ca3af] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {gymConfig.name}. All rights reserved.
          </p>
          <p className="text-[#9ca3af]/80">{gymConfig.demoNotice}</p>
        </div>
      </div>
    </footer>
  );
}
