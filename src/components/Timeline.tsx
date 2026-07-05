import { ChevronRight } from 'lucide-react';
import { timeline } from '../data/timeline';
import type { TimelinePhase } from '../data/types';

const accent: Record<
  TimelinePhase['accent'],
  { bg: string; text: string; dot: string }
> = {
  green: { bg: 'bg-accent-green', text: 'text-accent-green', dot: 'bg-accent-green' },
  brand: { bg: 'bg-brand-600', text: 'text-brand-600', dot: 'bg-brand-600' },
  orange: { bg: 'bg-accent-orange', text: 'text-accent-orange', dot: 'bg-accent-orange' },
  purple: { bg: 'bg-accent-purple', text: 'text-accent-purple', dot: 'bg-accent-purple' },
};

export default function Timeline() {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-lg ring-1 ring-slate-100">
      <h3 className="mb-5 text-center text-base font-bold text-slate-800">
        학교교육과정 연간 업무 흐름
      </h3>

      {/* 단계 헤더 (가로 흐름 + 화살표) */}
      <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2 xl:grid-cols-4">
        {timeline.map((phase, i) => {
          const a = accent[phase.accent];
          return (
            <div key={phase.stage} className="relative">
              <div
                className={`flex items-center justify-center gap-2 rounded-full ${a.bg} px-3 py-2 shadow-sm`}
              >
                <span
                  className={`rounded-full bg-white px-2 py-0.5 text-xs font-bold ${a.text}`}
                >
                  {phase.stage}
                </span>
                <span className="text-sm font-semibold text-white">
                  {phase.period}
                </span>
              </div>
              {i < timeline.length - 1 && (
                <ChevronRight
                  className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-slate-300 xl:block"
                  aria-hidden
                />
              )}
            </div>
          );
        })}
      </div>

      {/* 단계별 세부 업무 */}
      <div className="mt-3 grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2 xl:grid-cols-4">
        {timeline.map((phase) => {
          const a = accent[phase.accent];
          return (
            <ul key={phase.stage} className="space-y-1.5 px-1 pt-1">
              {phase.items.map((item) => (
                <li key={item.text}>
                  <div className="flex items-start gap-1.5 text-xs leading-relaxed text-slate-700">
                    <span
                      className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${a.dot}`}
                      aria-hidden
                    />
                    <span className="font-medium">{item.text}</span>
                  </div>
                  {item.sub && (
                    <ul className="mt-0.5 space-y-0.5 pl-3.5">
                      {item.sub.map((s) => (
                        <li
                          key={s}
                          className="text-[11px] leading-snug text-slate-400"
                        >
                          ({s})
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          );
        })}
      </div>
    </div>
  );
}
