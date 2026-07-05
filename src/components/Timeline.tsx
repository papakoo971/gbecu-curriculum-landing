import { ChevronRight } from 'lucide-react';
import { timeline } from '../data/timeline';

export default function Timeline() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-100">
      <h3 className="mb-6 text-lg font-bold text-slate-800">
        학교교육과정 연간 업무 흐름
      </h3>

      {/* 단계 헤더: 이어진 초록 띠 + 원형 배지 */}
      <div className="hidden xl:block">
        <div className="flex h-9 items-stretch rounded-full bg-gradient-to-r from-teal-600 via-emerald-500 to-emerald-400">
          {timeline.map((phase, i) => (
            <div
              key={phase.stage}
              className="relative flex flex-1 items-center gap-2 pl-2"
            >
              <span className="grid h-14 w-14 shrink-0 -translate-y-0 place-items-center rounded-full border-[3px] border-emerald-500 bg-amber-50 text-sm font-bold text-emerald-700 shadow-sm">
                {phase.stage}
              </span>
              <span className="text-base font-bold text-white">
                {phase.period}
              </span>
              {i < timeline.length - 1 && (
                <ChevronRight
                  className="absolute right-1 h-5 w-5 text-white/90"
                  aria-hidden
                />
              )}
            </div>
          ))}
        </div>

        {/* 단계별 세부 업무 (세로 구분선) */}
        <div className="mt-4 grid grid-cols-4 divide-x divide-slate-200">
          {timeline.map((phase) => (
            <ul key={phase.stage} className="space-y-2 px-3 first:pl-1 last:pr-1">
              {phase.items.map((item) => (
                <li key={item.text}>
                  <div className="flex items-start gap-1.5 text-[13px] leading-snug text-slate-800">
                    <span
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-700"
                      aria-hidden
                    />
                    <span className="font-medium">{item.text}</span>
                  </div>
                  {item.sub && (
                    <ul className="mt-0.5 space-y-0.5 pl-3">
                      {item.sub.map((s) => (
                        <li
                          key={s}
                          className="text-xs leading-snug text-emerald-600"
                        >
                          ({s})
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* 모바일/태블릿: 단계별 세로 나열 */}
      <div className="space-y-6 xl:hidden">
        {timeline.map((phase) => (
          <div key={phase.stage}>
            <div className="flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-600 to-emerald-400 py-1 pl-1 pr-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-emerald-500 bg-amber-50 text-sm font-bold text-emerald-700">
                {phase.stage}
              </span>
              <span className="text-sm font-bold text-white">{phase.period}</span>
            </div>
            <ul className="mt-3 space-y-2 px-2">
              {phase.items.map((item) => (
                <li key={item.text}>
                  <div className="flex items-start gap-1.5 text-[13px] leading-snug text-slate-800">
                    <span
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-700"
                      aria-hidden
                    />
                    <span className="font-medium">{item.text}</span>
                  </div>
                  {item.sub && (
                    <ul className="mt-0.5 space-y-0.5 pl-3">
                      {item.sub.map((s) => (
                        <li
                          key={s}
                          className="text-xs leading-snug text-emerald-600"
                        >
                          ({s})
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
