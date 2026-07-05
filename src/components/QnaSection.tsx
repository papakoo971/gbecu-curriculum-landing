import { MessagesSquare, Lightbulb, Monitor, FolderDown, ArrowRight } from 'lucide-react';

const notices = [
  {
    icon: Lightbulb,
    iconClass: 'bg-amber-50 text-amber-500',
    title: '이용 안내',
    lines: [
      '이 사이트는 학교교육과정 운영을 지원하기 위한 자료를 제공합니다.',
      '학교 상황에 맞게 참고하시어 활용하시기 바랍니다.',
    ],
  },
  {
    icon: Monitor,
    iconClass: 'bg-brand-50 text-brand-600',
    title: '자료 활용 안내',
    lines: [
      '모든 자료는 자유롭게 활용 가능합니다.',
      '출처 표기 후 사용해 주세요.',
      '자료는 지속적으로 업데이트됩니다.',
    ],
  },
  {
    icon: FolderDown,
    iconClass: 'bg-brand-50 text-brand-600',
    title: '자료 요청',
    lines: [
      '추가로 필요한 자료가 있으시면 요청해 주세요.',
      '검토 후 반영하겠습니다.',
    ],
  },
];

export default function QnaSection() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 pb-10">
      {/* Q&A 배너 */}
      <div className="flex flex-col gap-5 rounded-2xl bg-[#eceffb] p-6 sm:p-8 lg:flex-row lg:items-center">
        <div className="flex flex-1 items-center gap-5">
          <MessagesSquare
            className="h-12 w-12 shrink-0 text-indigo-400"
            aria-hidden
          />
          <div>
            <h2 className="text-2xl font-bold text-slate-900">자주하는 질문</h2>
            <p className="mt-1 text-sm text-slate-600">
              학교교육과정 운영과 관련된 궁금한 내용을 질문하고 답변을 확인하세요.
            </p>
          </div>
        </div>
        <a
          href="https://goodsam971.notion.site/394382c219bb80e8a5c4e5b6728aef9c?source=copy_link"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border-2 border-brand-600 bg-white px-6 py-3 text-sm font-bold text-brand-600 transition hover:bg-brand-50"
        >
          자주하는 질문으로 바로가기
          <ArrowRight className="h-4 w-4" aria-hidden />
        </a>
      </div>

      {/* 안내 스트립 */}
      <div className="mt-6 grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-slate-200">
        {notices.map(({ icon: Icon, iconClass, title, lines }) => (
          <div key={title} className="flex items-start gap-4 lg:px-8 lg:first:pl-0 lg:last:pr-0">
            <span
              className={`grid h-14 w-14 shrink-0 place-items-center rounded-full ${iconClass}`}
            >
              <Icon className="h-7 w-7" aria-hidden />
            </span>
            <div>
              <h3 className="text-base font-bold text-slate-900">{title}</h3>
              <div className="mt-1.5 space-y-0.5">
                {lines.map((line) => (
                  <p key={line} className="text-[13px] leading-relaxed text-slate-600">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
