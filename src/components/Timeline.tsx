import { timeline } from '../data/timeline';
import type { TimelinePhase } from '../data/types';

const accentClass: Record<TimelinePhase['accent'], string> = {
  green: 'bg-accent-green',
  orange: 'bg-accent-orange',
  purple: 'bg-accent-purple',
  brand: 'bg-brand-600',
};

export default function Timeline() {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-lg ring-1 ring-slate-100">
      <h3 className="mb-4 text-center text-base font-bold text-slate-800">
        학교교육과정 연간 업무 흐름
      </h3>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {timeline.map((phase) => (
          <div
            key={phase.period}
            className="overflow-hidden rounded-xl border border-slate-100"
          >
            <div
              className={`${accentClass[phase.accent]} px-3 py-2 text-center text-sm font-semibold text-white`}
            >
              {phase.period}
            </div>
            <ul className="space-y-1 px-3 py-3">
              {phase.items.map((item) => (
                <li key={item} className="text-xs leading-relaxed text-slate-600">
                  · {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
