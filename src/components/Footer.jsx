import { Instagram, MapPin } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';

export default function Footer() {
  return (
    <footer className="bg-[#101113] pt-12 pb-24 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-[#272a30] pb-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-2xl font-extrabold tracking-wider text-[#efece6] uppercase">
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
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#272a30] bg-[#17191c] px-4 py-2 text-xs font-semibold text-[#efece6] transition-colors hover:border-[#dc2626]"
            >
              <Instagram className="h-4 w-4 text-[#dc2626]" aria-hidden="true" />
              <span>{gymConfig.contact.instagramHandle}</span>
            </a>

            <a
              href={gymConfig.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#272a30] bg-[#17191c] px-4 py-2 text-xs font-semibold text-[#efece6] transition-colors hover:border-[#dc2626]"
            >
              <MapPin className="h-4 w-4 text-[#dc2626]" aria-hidden="true" />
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
