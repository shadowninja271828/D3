'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  ClipboardList,
  Dumbbell,
  Flame,
  MonitorPlay,
  Users,
} from 'lucide-react';
import { gymConfig } from '../data/gymConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const iconMap = {
  Dumbbell,
  Activity,
  Users,
  Flame,
  MonitorPlay,
  ClipboardList,
};

export default function Facilities() {
  const [activeId, setActiveId] = useState(gymConfig.facilities[0].id);
  const [imgErrorMap, setImgErrorMap] = useState({});

  const activeZone =
    gymConfig.facilities.find((f) => f.id === activeId) || gymConfig.facilities[0];
  const ActiveIcon = iconMap[activeZone.icon] || Dumbbell;

  const trialUrl = buildWhatsAppUrl(
    gymConfig.contact.whatsappNumber,
    `Hi ${gymConfig.name}, I would like to try out the ${activeZone.title} zone during a free trial session.`
  );

  return (
    <section
      id="programs"
      className="scroll-mt-20 border-b border-[#232732] bg-[#0a0b0e] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#232732] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs tracking-[0.22em] text-[#d97706] uppercase">
              01 // TRAINING FLOOR
            </p>
            <h2 className="font-display mt-2 text-4xl font-bold tracking-tight text-[#f2efe9] uppercase sm:text-5xl">
              SIX ZONES. <span className="text-[#ea580c]">ONE STANDARD.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8f96a3]">
            Select any training zone to inspect what is available on our College Road floor.
          </p>
        </div>

        {/* Interactive Split Architectural Showcase */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Numbered Interactive Index */}
          <div className="flex flex-col divide-y divide-[#232732] border-y border-[#232732] lg:col-span-5">
            {gymConfig.facilities.map((zone) => {
              const Icon = iconMap[zone.icon] || Dumbbell;
              const isActive = zone.id === activeId;

              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setActiveId(zone.id)}
                  onMouseEnter={() => setActiveId(zone.id)}
                  className={`group relative flex min-h-[64px] w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors ${
                    isActive
                      ? 'bg-[#12141a] text-[#f2efe9]'
                      : 'bg-transparent text-[#8f96a3] hover:bg-[#12141a]/60 hover:text-[#f2efe9]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-zone-bar"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute top-0 bottom-0 left-0 w-[3px] bg-[#ea580c]"
                    />
                  )}

                  <div className="flex items-center gap-3.5">
                    <span
                      className={`font-mono-tech text-xs ${
                        isActive ? 'text-[#ea580c]' : 'text-[#8f96a3]/70'
                      }`}
                    >
                      {zone.code}
                    </span>
                    <span className="font-display text-xl font-semibold tracking-wide uppercase">
                      {zone.title}
                    </span>
                  </div>

                  <Icon
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      isActive
                        ? 'text-[#d97706]'
                        : 'text-[#8f96a3]/60 group-hover:text-[#f2efe9]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Animated Visual Spotlight Stage */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeZone.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden border border-[#232732] bg-[#12141a]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#181b23]">
                  {!imgErrorMap[activeZone.id] && activeZone.image ? (
                    <img
                      src={activeZone.image}
                      alt={activeZone.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                      onError={() =>
                        setImgErrorMap((prev) => ({ ...prev, [activeZone.id]: true }))
                      }
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[#ea580c]">
                      <ActiveIcon className="h-12 w-12" aria-hidden="true" />
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12141a] via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 border border-white/15 bg-[#0a0b0e]/85 px-3 py-1.5 backdrop-blur-sm">
                    <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#d97706] uppercase">
                      ZONE {activeZone.code}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[#ea580c] uppercase">
                    {activeZone.spec}
                  </p>
                  <h3 className="font-display mt-2 text-3xl font-bold tracking-wide text-[#f2efe9] uppercase">
                    {activeZone.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9ca3af] sm:text-base">
                    {activeZone.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[#232732] pt-4">
                    <span className="font-mono-tech text-[11px] text-[#8f96a3] uppercase">
                      Included in all memberships
                    </span>
                    <a
                      href={trialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#ea580c] uppercase transition-colors hover:text-[#f2efe9]"
                    >
                      <span>Try This Zone</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
