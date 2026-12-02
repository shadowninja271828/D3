'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, ClipboardList, Dumbbell, Flame, Users } from 'lucide-react';
import { gymConfig } from '../data/gymConfig';

const iconMap = {
  Dumbbell,
  Users,
  Activity,
  Flame,
  ClipboardList,
};

function FeaturedBentoCard({ item, index }) {
  const [imgError, setImgError] = useState(false);
  const Icon = iconMap[item.icon] || Dumbbell;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="grid overflow-hidden rounded-xl border border-[#272a30] bg-[#17191c] sm:grid-cols-12 lg:col-span-6"
    >
      {/* Image Left (Desktop) / Top (Mobile) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#101113] sm:col-span-5 sm:aspect-auto sm:h-full">
        {!imgError ? (
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full min-h-[200px] w-full items-center justify-center bg-[#101113] text-[#dc2626]">
            <Icon className="h-10 w-10" aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Copy Right (Desktop) */}
      <div className="flex flex-col justify-between p-6 sm:col-span-7">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#dc2626] uppercase">
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{item.eyebrow}</span>
          </div>

          <h3 className="font-display mt-3 text-3xl font-bold tracking-wide text-[#efece6] uppercase">
            {item.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#9ca3af]">
            {item.description}
          </p>
        </div>

        <div className="mt-6 h-[1px] w-12 bg-[#dc2626]/70" aria-hidden="true" />
      </div>
    </motion.article>
  );
}

export default function Facilities() {
  return (
    <section
      id="programs"
      className="scroll-mt-20 border-b border-[#272a30] bg-[#101113] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.22em] text-[#dc2626] uppercase">
            Training & Programs
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-[#efece6] uppercase sm:text-5xl">
            BUILT AROUND CORE STRENGTH & CONDITIONING
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9ca3af] sm:text-base">
            Every zone on our College Road floor is kept functional, uncluttered, and backed by attentive coaches.
          </p>
        </div>

        {/* 12-Column Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Top Row: 2 Wide Featured Side-by-Side Cards (col-span-6 each) */}
          {gymConfig.featuredPrograms.map((item, idx) => (
            <FeaturedBentoCard key={item.id} item={item} index={idx} />
          ))}

          {/* Bottom Row: 3 Compact Horizontal Cards (col-span-4 each) */}
          {gymConfig.compactPrograms.map((item, idx) => {
            const Icon = iconMap[item.icon] || Activity;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="flex items-start gap-4 rounded-xl border border-[#272a30] bg-[#17191c] p-5 lg:col-span-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#272a30] bg-[#101113] text-[#dc2626]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-wide text-[#efece6] uppercase">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#9ca3af]">
                    {item.description}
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
