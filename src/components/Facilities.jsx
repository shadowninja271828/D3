'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  ClipboardList,
  Dumbbell,
  Flame,
  Users,
  Weight,
} from 'lucide-react';
import { gymConfig } from '../data/gymConfig';

const iconMap = {
  Dumbbell,
  Weight,
  Activity,
  Flame,
  Users,
  ClipboardList,
};

function ProgramCard({ item, index }) {
  const [imgError, setImgError] = useState(false);
  const Icon = iconMap[item.icon] || Dumbbell;

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      whileHover={{ y: -5 }}
      className="group overflow-hidden rounded-2xl border border-[#262832] bg-[#121318] transition-colors hover:border-[#f59e0b]/70"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1a1c23]">
        {!imgError ? (
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#1a1c23] text-[#f59e0b]">
            <Icon className="h-10 w-10" aria-hidden="true" />
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121318] via-transparent to-black/25" />

        {/* Top-Left Signal Amber Icon Badge */}
        <div className="absolute top-3.5 left-3.5 flex h-10 w-10 items-center justify-center rounded-xl bg-[#f59e0b] text-[#0b0b0d] shadow-md">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>

        {/* Top-Right Price / Included Pill */}
        <span className="absolute top-3.5 right-3.5 rounded-full border border-white/10 bg-[#0b0b0d]/85 px-3 py-1 text-[11px] font-semibold text-[#f3f4f6] backdrop-blur-sm">
          {item.pill}
        </span>
      </div>

      <div className="p-5">
        <h3 className="font-display text-2xl tracking-wide text-[#f3f4f6] uppercase">
          {item.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#9ca3af]">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
}

export default function Facilities() {
  return (
    <section
      id="programs"
      className="scroll-mt-20 border-b border-[#262832] bg-[#0b0b0d] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-[#f59e0b] uppercase">
              <span className="h-[2px] w-7 bg-[#f59e0b]" aria-hidden="true" />
              <span>What We Train</span>
            </div>
            <h2 className="font-display mt-3 text-4xl leading-none text-[#f3f4f6] uppercase sm:text-6xl">
              SIX WAYS TO <span className="text-[#f59e0b]">BUILD REAL STRENGTH.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#9ca3af] sm:text-base">
              Clean equipment, supportive floor coaches, and structured routines built for everyday progress on College Road.
            </p>
          </div>

          <a
            href="#plans"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full border border-[#2f323e] bg-[#121318] px-5 py-2.5 text-xs font-bold tracking-wider text-[#f3f4f6] uppercase transition-colors hover:border-[#f59e0b] hover:text-[#f59e0b]"
          >
            <span>See Pricing</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Static 3-Column Desktop / 1-Column Mobile Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {gymConfig.facilities.map((item, idx) => (
            <ProgramCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
