'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  ClipboardList,
  Dumbbell,
  Flame,
  MonitorPlay,
  Users,
} from 'lucide-react';
import { gymConfig } from '../data/gymConfig';

const iconMap = {
  Dumbbell,
  Activity,
  Users,
  Flame,
  MonitorPlay,
  ClipboardList,
};

function PhotoFacilityCard({ item, index }) {
  const [imgError, setImgError] = useState(false);
  const Icon = iconMap[item.icon] || Dumbbell;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      data-keep-dark="true"
      className="group relative overflow-hidden rounded-2xl border border-[#252934] bg-[#13151b] transition-colors hover:border-[#f97316]/70"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#13151b]">
        {!imgError && item.image ? (
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#1b1e26] text-[#f97316]">
            <Icon className="h-10 w-10" aria-hidden="true" />
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0c0f] via-[#0b0c0f]/35 to-transparent" />

        <div className="absolute top-3.5 left-3.5 flex h-10 w-10 items-center justify-center rounded-xl bg-[#f97316] text-[#0b0c0f] shadow-lg">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>

        <span className="absolute top-3.5 right-3.5 rounded-full border border-white/10 bg-[#0b0c0f]/80 px-3 py-1 text-[11px] font-semibold text-[#f3f4f6] backdrop-blur-sm">
          {item.badge}
        </span>

        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="font-display text-2xl tracking-wide text-[#f3f4f6] uppercase">
            {item.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#d1d5db]">
            {item.description}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export default function Facilities() {
  const photoFacilities = gymConfig.facilities.filter((f) => f.image);
  const extraFacilities = gymConfig.facilities.filter((f) => !f.image);

  return (
    <section
      id="programs"
      className="scroll-mt-20 border-b border-[#252934] bg-[#0b0c0f] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-[#f97316] uppercase">
              <span className="h-[2px] w-7 bg-[#f97316]" aria-hidden="true" />
              <span>What We Train</span>
            </div>
            <h2 className="font-display mt-3 text-4xl leading-none text-[#f3f4f6] uppercase sm:text-6xl">
              SIX WAYS TO <span className="text-[#f97316]">GET STRONGER.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#9ca3af] sm:text-base">
              Whether you are picking up your first dumbbell, building cardio stamina, or training late after college and work — every zone is maintained for daily consistency.
            </p>
          </motion.div>

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="#plans"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full border border-[#2f3543] bg-[#13151b] px-5 py-2.5 text-xs font-bold tracking-wider text-[#f3f4f6] uppercase transition-colors hover:border-[#f97316] hover:text-[#f97316]"
          >
            <span>See Membership Plans</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.a>
        </div>

        {/* Top Row: Photo-Backed Editorial Cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {photoFacilities.map((item, idx) => (
            <PhotoFacilityCard key={item.id} item={item} index={idx} />
          ))}
        </div>

        {/* Bottom Row: Sleek Matte Dark Support Cards */}
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {extraFacilities.map((item, idx) => {
            const Icon = iconMap[item.icon] || Dumbbell;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-[#252934] bg-[#13151b] p-5 transition-colors hover:border-[#f97316]/60"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1b1e26] text-[#f97316]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-[#252934] bg-[#0b0c0f] px-3 py-1 text-[11px] font-medium text-[#9ca3af]">
                    {item.badge}
                  </span>
                </div>
                <h3 className="font-display mt-4 text-xl tracking-wide text-[#f3f4f6] uppercase">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9ca3af]">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
