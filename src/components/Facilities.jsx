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
      className="scroll-mt-20 border-b border-[#272c38] bg-[#0f1115] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#d97706]">
            Training & Facilities
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#f3f4f6] sm:text-3xl">
            Everything needed for steady strength and conditioning
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9ca3af] sm:text-base">
            Clean, maintained equipment and floor guidance without overcrowding or hidden extras.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gymConfig.facilities.map((item) => {
            const Icon = iconMap[item.icon] || Dumbbell;
            return (
              <article
                key={item.id}
                className="rounded-xl border border-[#272c38] bg-[#161920] p-5 transition-colors hover:border-[#ea580c]/60"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#272c38] bg-[#1d212b] text-[#ea580c]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-[#f3f4f6]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9ca3af]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
