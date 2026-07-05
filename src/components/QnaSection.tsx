import { HelpCircle, FileText, Download, MessageCircle } from 'lucide-react';
import { qnaItems } from '../data/qna';

const banners = [
  { icon: FileText, label: '서식 자료 모음' },
  { icon: Download, label: '자료 일괄 다운로드' },
  { icon: MessageCircle, label: '문의하기' },
];

export default function QnaSection() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex flex-col gap-6 rounded-2xl bg-white p-8 shadow-sm lg:flex-row lg:items-center lg:justify-between">
          <div className="flex-1">
            <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-slate-900">
              <HelpCircle className="h-5 w-5 text-brand-600" />
              자주 묻는 질문
            </h2>
            <ul className="space-y-3">
              {qnaItems.map((item) => (
                <li key={item.question}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-slate-600 hover:text-brand-700"
                  >
                    Q. {item.question}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Q&A 바로가기
          </a>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {banners.map(({ icon: Icon, label }) => (
            <a
              key={label}
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm font-medium text-slate-700 hover:border-brand-300 hover:text-brand-700"
            >
              <Icon className="h-6 w-6 text-brand-500" />
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
