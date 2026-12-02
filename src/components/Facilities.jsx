'use client';

import { motion } from 'framer-motion';
import {
  Activity,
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

export default function Facilities() {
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
            Clean, serviceable equipment and supportive floor coaching built for everyday consistency.
          </p>
        </div>

        {/* Crisp Matte Dark Cards (#161920) with lucide-react icons — zero photos */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gymConfig.facilities.map((zone, idx) => {
            const Icon = iconMap[zone.icon] || Dumbbell;

            return (
              <motion.article
                key={zone.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="flex flex-col justify-between border border-[#232732] bg-[#161920] p-6 transition-colors hover:border-[#ea580c]/70"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center border border-[#232732] bg-[#0f1115] text-[#ea580c]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono-tech text-xs tracking-[0.18em] text-[#d97706]">
                      {zone.code}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-2xl font-bold tracking-wide text-[#f2efe9] uppercase">
                    {zone.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#9ca3af]">
                    {zone.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#232732] pt-3.5">
                  <p className="font-mono-tech text-[11px] tracking-[0.12em] text-[#8f96a3] uppercase">
                    {zone.spec}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
