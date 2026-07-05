import { Clipboard, LayoutGrid, Play, CheckCircle2, ChevronRight } from 'lucide-react';
import type { ComponentType } from 'react';
import { materials } from '../data/materials';
import type { MaterialCard } from '../data/types';

const iconMap: Record<MaterialCard['icon'], ComponentType<{ className?: string }>> = {
  clipboard: Clipboard,
  layout: LayoutGrid,
  play: Play,
  check: CheckCircle2,
};

export default function MaterialCards() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="mb-8 text-center text-2xl font-bold text-slate-900">
        과정별 자료 바로가기
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {materials.map((card) => {
          const Icon = iconMap[card.icon];
          return (
            <article
              key={card.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{card.title}</h3>
              <p className="mt-1 text-sm text-slate-500">{card.description}</p>
              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                {card.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between text-sm text-slate-600 hover:text-brand-700"
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="h-4 w-4 text-slate-300" />
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
