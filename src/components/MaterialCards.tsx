import { FileText, ArrowRight } from 'lucide-react';
import { materials } from '../data/materials';
import type { MaterialCard } from '../data/types';

const accent: Record<
  MaterialCard['accent'],
  { badge: string; title: string; card: string; icon: string; arrow: string }
> = {
  blue: {
    badge: 'bg-brand-600',
    title: 'text-brand-600',
    card: 'border-brand-100 bg-brand-50/60',
    icon: 'bg-brand-50 text-brand-600',
    arrow: 'text-brand-600',
  },
  green: {
    badge: 'bg-emerald-600',
    title: 'text-emerald-600',
    card: 'border-emerald-100 bg-emerald-50/60',
    icon: 'bg-emerald-50 text-emerald-600',
    arrow: 'text-emerald-600',
  },
  orange: {
    badge: 'bg-orange-500',
    title: 'text-orange-500',
    card: 'border-orange-100 bg-orange-50/60',
    icon: 'bg-orange-50 text-orange-500',
    arrow: 'text-orange-500',
  },
  purple: {
    badge: 'bg-violet-600',
    title: 'text-violet-600',
    card: 'border-violet-100 bg-violet-50/60',
    icon: 'bg-violet-50 text-violet-600',
    arrow: 'text-violet-600',
  },
};

export default function MaterialCards() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="mb-6 text-xl font-bold text-slate-900">
          과정별 자료 바로가기
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {materials.map((card) => {
            const a = accent[card.accent];
            return (
              <article
                key={card.id}
                className={`rounded-2xl border p-5 ${a.card}`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-bold text-white ${a.badge}`}
                  >
                    {card.number}
                  </span>
                  <div>
                    <h3 className={`text-lg font-bold ${a.title}`}>
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-500">{card.subtitle}</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-3">
                  {card.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-3.5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                      >
                        <span
                          className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${a.icon}`}
                        >
                          <FileText className="h-4.5 w-4.5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-bold text-slate-900">
                            {link.label}
                          </span>
                          <span className="block truncate text-xs text-slate-500">
                            {link.description}
                          </span>
                        </span>
                        <ArrowRight
                          className={`h-4 w-4 shrink-0 ${a.arrow}`}
                          aria-hidden
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
