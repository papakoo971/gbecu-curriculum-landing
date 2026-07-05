import { useState } from 'react';
import { Search, Menu, X } from 'lucide-react';

const navItems = [
  '홈',
  '교육과정 준비',
  '교육과정 편성',
  '교육과정 운영',
  '평가 및 환류',
  '자료실',
  '참고 사례',
  'Q&A',
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-md bg-brand-600 text-sm font-bold text-white">
            경북
          </div>
          <span className="text-sm font-semibold text-slate-700 sm:text-base">
            경상북도교육청
          </span>
        </div>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className={
                item === '홈'
                  ? 'rounded-md bg-brand-600 px-3 py-2 text-sm font-medium text-white'
                  : 'rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-brand-50 hover:text-brand-700'
              }
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center rounded-full border border-slate-300 px-3 py-1.5 sm:flex">
            <input
              type="text"
              placeholder="검색어를 입력하세요"
              className="w-32 bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <button
            type="button"
            aria-label="메뉴 열기"
            className="rounded-md p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-slate-200 bg-white px-4 py-2 lg:hidden">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className={
                item === '홈'
                  ? 'block rounded-md bg-brand-50 px-3 py-2 text-sm font-medium text-brand-700'
                  : 'block rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50'
              }
            >
              {item}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
