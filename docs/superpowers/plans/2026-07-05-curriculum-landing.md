# 2027 학교교육과정 도움자료 랜딩 페이지 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 경상남도교육청 "2027 학교교육과정 도움자료"의 반응형 메인 랜딩 페이지 1개를 정적 사이트로 구현한다.

**Architecture:** React + Vite 단일 페이지 앱. 화면은 Header / Hero(+Timeline) / MaterialCards / QnaSection / Footer 컴포넌트로 분리한다. 자료 목록·타임라인·Q&A는 `src/data/`의 타입 안전 데이터 파일에서 렌더링하며, 자료 버튼은 구글 드라이브 링크를 새 탭으로 연다. 서버·DB·라우팅은 없다.

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS v4, Pretendard(폰트), lucide-react(아이콘), Vitest + React Testing Library(테스트).

---

## File Structure

| 파일 | 책임 |
|------|------|
| `package.json`, `vite.config.ts`, `tsconfig*.json` | 프로젝트/빌드 설정 |
| `index.html` | HTML 진입점, Pretendard 폰트 로드 |
| `src/main.tsx` | React 부트스트랩 |
| `src/index.css` | Tailwind import, 전역 폰트/색상 토큰 |
| `src/App.tsx` | 페이지 조립(섹션 배치) |
| `src/data/types.ts` | 공용 타입 정의 |
| `src/data/materials.ts` | 과정별 자료 카드 데이터 |
| `src/data/timeline.ts` | 연간 업무 흐름 데이터 |
| `src/data/qna.ts` | Q&A 데이터 |
| `src/components/Header.tsx` | 로고·네비게이션·검색창·모바일 햄버거 |
| `src/components/Hero.tsx` | 타이틀 블록 + Timeline 배치 |
| `src/components/Timeline.tsx` | 4단계 업무 흐름 카드 |
| `src/components/MaterialCards.tsx` | 과정별 자료 카드 4종 |
| `src/components/QnaSection.tsx` | Q&A 목록 + 바로가기 + 아이콘 배너 |
| `src/components/Footer.tsx` | 기관 정보 |
| `src/components/__tests__/*.test.tsx` | 컴포넌트 동작 테스트 |

**테스트 전략:** 레이아웃/반응형은 브라우저에서 육안으로 검증한다. 자동화 테스트는 데이터 기반 동작(스펙 성공 기준 3·4)에 집중한다 — 자료 카드가 데이터에서 렌더링되는지, 자료 링크가 `target="_blank"`인지, 타임라인 단계가 모두 렌더링되는지. 최종적으로 `npm run build` 통과를 확인한다.

---

## Task 1: 프로젝트 스캐폴딩 (Vite + React + TS)

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.node.json`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/vite-env.d.ts`

- [ ] **Step 1: Vite 프로젝트 생성 (현재 폴더에)**

Run:
```powershell
npm create vite@latest . -- --template react-ts
```
프롬프트에서 현재 디렉터리에 스캐폴딩하도록 확인(기존 `docs/`, `.omc/`는 유지). 생성되는 기본 파일을 수락한다.

- [ ] **Step 2: 의존성 설치**

Run:
```powershell
npm install
```
Expected: `node_modules/` 생성, 오류 없음.

- [ ] **Step 3: git 저장소 초기화 및 .gitignore 확인**

Run:
```powershell
git init
```
Vite 템플릿이 생성한 `.gitignore`에 `node_modules`, `dist`가 포함됐는지 확인한다. 없으면 추가한다.

- [ ] **Step 4: 개발 서버 실행 확인**

Run:
```powershell
npm run dev
```
Expected: `http://localhost:5173`에서 Vite 기본 페이지 표시. 확인 후 Ctrl+C로 종료.

- [ ] **Step 5: Commit**

```powershell
git add -A
git commit -m "chore: scaffold Vite + React + TS project"
```

---

## Task 2: Tailwind CSS v4 + Pretendard 폰트 + 브랜드 색상

**Files:**
- Modify: `vite.config.ts`, `src/index.css`, `index.html`
- Delete: `src/App.css`(Vite 기본, 사용 안 함)

- [ ] **Step 1: Tailwind v4 설치**

Run:
```powershell
npm install tailwindcss @tailwindcss/vite
```

- [ ] **Step 2: Vite 플러그인 등록 — `vite.config.ts`**

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

- [ ] **Step 3: 전역 스타일/색상 토큰 — `src/index.css` (전체 교체)**

```css
@import "tailwindcss";

@theme {
  --color-brand-50: #eef4fb;
  --color-brand-100: #d6e4f5;
  --color-brand-500: #2f6fd0;
  --color-brand-600: #1f5bb5;
  --color-brand-700: #17478f;
  --color-brand-900: #0f2f5e;
  --color-accent-green: #2bae66;
  --color-accent-orange: #f0913a;
  --color-accent-purple: #7b5cd6;
  --font-sans: "Pretendard Variable", Pretendard, system-ui, sans-serif;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-sans);
  color: #1f2937;
  background: #ffffff;
}
```

- [ ] **Step 4: Pretendard 폰트 로드 — `index.html`의 `<head>`에 추가**

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendard-variable.min.css"
/>
```
그리고 `<title>`을 `2027 학교교육과정 도움자료`로, `<html lang="en">`을 `<html lang="ko">`로 변경한다.

- [ ] **Step 5: 미사용 파일 정리**

`src/App.css`를 삭제하고, `src/App.tsx`에서 `import './App.css'`와 `import './index.css'` 관련 정리 — `main.tsx`에서 `import './index.css'`만 유지한다.

- [ ] **Step 6: Tailwind 동작 확인 — `src/App.tsx` (임시)**

```tsx
function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-50">
      <h1 className="text-3xl font-bold text-brand-700">Tailwind OK</h1>
    </div>
  )
}

export default App
```

Run: `npm run dev` → 파란 배경에 파란 굵은 글씨가 보이면 성공. 확인 후 종료.

- [ ] **Step 7: Commit**

```powershell
git add -A
git commit -m "chore: add Tailwind v4, Pretendard font, brand colors"
```

---

## Task 3: 테스트 환경 구성 (Vitest + RTL)

**Files:**
- Modify: `package.json`, `vite.config.ts`
- Create: `src/test/setup.ts`

- [ ] **Step 1: 테스트 의존성 설치**

Run:
```powershell
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

- [ ] **Step 2: 테스트 setup 파일 — `src/test/setup.ts`**

```ts
import '@testing-library/jest-dom'
```

- [ ] **Step 3: Vitest 설정 — `vite.config.ts` 갱신**

```ts
/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
})
```

- [ ] **Step 4: 테스트 스크립트 추가 — `package.json`의 `scripts`에 추가**

```json
"test": "vitest run",
"test:watch": "vitest"
```

- [ ] **Step 5: 스모크 테스트 — `src/test/smoke.test.ts`**

```ts
import { describe, it, expect } from 'vitest'

describe('test environment', () => {
  it('runs', () => {
    expect(1 + 1).toBe(2)
  })
})
```

- [ ] **Step 6: 테스트 실행 확인**

Run: `npm run test`
Expected: 1 passed.

- [ ] **Step 7: Commit**

```powershell
git add -A
git commit -m "chore: configure Vitest + React Testing Library"
```

---

## Task 4: 공용 타입 및 데이터 파일

**Files:**
- Create: `src/data/types.ts`, `src/data/materials.ts`, `src/data/timeline.ts`, `src/data/qna.ts`

- [ ] **Step 1: 타입 정의 — `src/data/types.ts`**

```ts
export type MaterialCategory = '준비' | '편성' | '운영' | '평가';

export interface MaterialLink {
  label: string;
  href: string;                 // 구글 드라이브 URL (임시: '#')
  type: 'view' | 'download';
}

export interface MaterialCard {
  id: string;
  category: MaterialCategory;
  title: string;
  description: string;
  icon: 'clipboard' | 'layout' | 'play' | 'check'; // lucide 아이콘 키
  links: MaterialLink[];
}

export interface TimelinePhase {
  period: string;               // 예: "전년 12월"
  accent: 'green' | 'orange' | 'purple' | 'brand';
  items: string[];
}

export interface QnaItem {
  question: string;
  href: string;
}
```

- [ ] **Step 2: 자료 카드 데이터 — `src/data/materials.ts`**

```ts
import type { MaterialCard } from './types';

export const materials: MaterialCard[] = [
  {
    id: 'prepare',
    category: '준비',
    title: '교육과정 준비',
    description: '2027 학교교육과정 준비를 위한 안내 자료',
    icon: 'clipboard',
    links: [
      { label: '관련 자료 보기', href: '#', type: 'view' },
      { label: '참고 서식', href: '#', type: 'download' },
      { label: '참고 사례', href: '#', type: 'view' },
    ],
  },
  {
    id: 'organize',
    category: '편성',
    title: '교육과정 편성',
    description: '학교 교육과정 편성 단계 도움 자료',
    icon: 'layout',
    links: [
      { label: '관련 자료 보기', href: '#', type: 'view' },
      { label: '참고 서식', href: '#', type: 'download' },
      { label: '참고 사례', href: '#', type: 'view' },
    ],
  },
  {
    id: 'operate',
    category: '운영',
    title: '교육과정 운영',
    description: '교육과정 운영 실행을 위한 도움 자료',
    icon: 'play',
    links: [
      { label: '관련 자료 보기', href: '#', type: 'view' },
      { label: '참고 서식', href: '#', type: 'download' },
      { label: '참고 사례', href: '#', type: 'view' },
    ],
  },
  {
    id: 'evaluate',
    category: '평가',
    title: '평가 및 환류',
    description: '교육과정 평가와 환류를 위한 도움 자료',
    icon: 'check',
    links: [
      { label: '관련 자료 보기', href: '#', type: 'view' },
      { label: '참고 서식', href: '#', type: 'download' },
      { label: '참고 사례', href: '#', type: 'view' },
    ],
  },
];
```

- [ ] **Step 3: 타임라인 데이터 — `src/data/timeline.ts`**

```ts
import type { TimelinePhase } from './types';

export const timeline: TimelinePhase[] = [
  {
    period: '전년 12월',
    accent: 'green',
    items: ['학교교육과정 준비', '교육과정 워크숍', '전년도 교육과정 평가'],
  },
  {
    period: '1~2월',
    accent: 'brand',
    items: ['학교교육과정 편성', '교과(군)별 시수 편성', '교육과정 심의'],
  },
  {
    period: '3~12월',
    accent: 'orange',
    items: ['학교교육과정 운영', '교수·학습 및 평가', '교육활동 점검'],
  },
  {
    period: '11~12월',
    accent: 'purple',
    items: ['교육과정 평가 및 환류', '결과 분석', '차년도 계획 반영'],
  },
];
```

- [ ] **Step 4: Q&A 데이터 — `src/data/qna.ts`**

```ts
import type { QnaItem } from './types';

export const qnaItems: QnaItem[] = [
  { question: '학교교육과정 편성 시 시수 배정 기준은 어떻게 되나요?', href: '#' },
  { question: '교육과정 도움자료는 어디에서 내려받을 수 있나요?', href: '#' },
  { question: '참고 서식은 자유롭게 수정하여 사용할 수 있나요?', href: '#' },
];
```

- [ ] **Step 5: 타입 체크 확인**

Run: `npx tsc --noEmit`
Expected: 오류 없음.

- [ ] **Step 6: Commit**

```powershell
git add -A
git commit -m "feat: add data types and content (materials, timeline, qna)"
```

---

## Task 5: Header 컴포넌트

**Files:**
- Create: `src/components/Header.tsx`

- [ ] **Step 1: Header 구현 — `src/components/Header.tsx`**

```tsx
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
            경남
          </div>
          <span className="text-sm font-semibold text-slate-700 sm:text-base">
            경상남도교육청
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
```

- [ ] **Step 2: lucide-react 설치**

Run:
```powershell
npm install lucide-react
```

- [ ] **Step 3: 임시 렌더 확인 — `src/App.tsx`**

```tsx
import Header from './components/Header';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
    </div>
  );
}

export default App;
```

Run: `npm run dev` → 상단에 로고·네비게이션·검색창이 보이고, 창을 좁히면 햄버거 메뉴가 나타나면 성공.

- [ ] **Step 4: Commit**

```powershell
git add -A
git commit -m "feat: add Header with responsive nav and search UI"
```

---

## Task 6: Timeline 컴포넌트

**Files:**
- Create: `src/components/Timeline.tsx`, `src/components/__tests__/Timeline.test.tsx`

- [ ] **Step 1: 실패 테스트 작성 — `src/components/__tests__/Timeline.test.tsx`**

```tsx
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Timeline from '../Timeline';
import { timeline } from '../../data/timeline';

describe('Timeline', () => {
  it('renders every phase period from data', () => {
    render(<Timeline />);
    for (const phase of timeline) {
      expect(screen.getByText(phase.period)).toBeInTheDocument();
    }
  });
});
```

- [ ] **Step 2: 테스트 실패 확인**

Run: `npm run test -- Timeline`
Expected: FAIL ("Cannot find module '../Timeline'").

- [ ] **Step 3: 구현 — `src/components/Timeline.tsx`**

```tsx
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
```

- [ ] **Step 4: 테스트 통과 확인**

Run: `npm run test -- Timeline`
Expected: PASS.

- [ ] **Step 5: Commit**

```powershell
git add -A
git commit -m "feat: add Timeline (annual workflow) component"
```

---

## Task 7: Hero 컴포넌트

**Files:**
- Create: `src/components/Hero.tsx`

- [ ] **Step 1: 구현 — `src/components/Hero.tsx`**

```tsx
import Timeline from './Timeline';

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-brand-50 to-white">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 lg:grid-cols-2 lg:py-16">
        <div>
          <p className="mb-2 text-sm font-semibold text-brand-600">2027</p>
          <h1 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
            학교교육과정 도움자료
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
            학교교육과정, 함께 설계하고 성장하는 교육. 준비부터 평가·환류까지
            단계별 자료를 한곳에서 확인하세요.
          </p>
        </div>
        <Timeline />
      </div>
    </section>
  );
}
```

- [ ] **Step 2: 렌더 확인 — `src/App.tsx`에 Hero 추가**

```tsx
import Header from './components/Header';
import Hero from './components/Hero';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
    </div>
  );
}

export default App;
```

Run: `npm run dev` → 좌측 타이틀, 우측 타임라인 카드가 2단으로 보이고, 좁은 화면에서 세로로 쌓이면 성공.

- [ ] **Step 3: Commit**

```powershell
git add -A
git commit -m "feat: add Hero section with timeline layout"
```

---

## Task 8: MaterialCards 컴포넌트 (핵심 — 자료 링크)

**Files:**
- Create: `src/components/MaterialCards.tsx`, `src/components/__tests__/MaterialCards.test.tsx`

- [ ] **Step 1: 실패 테스트 작성 — `src/components/__tests__/MaterialCards.test.tsx`**

```tsx
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import MaterialCards from '../MaterialCards';
import { materials } from '../../data/materials';

describe('MaterialCards', () => {
  it('renders a card title for every material', () => {
    render(<MaterialCards />);
    for (const card of materials) {
      expect(screen.getByText(card.title)).toBeInTheDocument();
    }
  });

  it('renders every material link as a new-tab anchor', () => {
    render(<MaterialCards />);
    const totalLinks = materials.reduce((n, c) => n + c.links.length, 0);
    const anchors = screen
      .getAllByRole('link')
      .filter((a) => a.getAttribute('target') === '_blank');
    expect(anchors.length).toBe(totalLinks);
    for (const a of anchors) {
      expect(a).toHaveAttribute('rel', expect.stringContaining('noopener'));
    }
  });
});
```

- [ ] **Step 2: 테스트 실패 확인**

Run: `npm run test -- MaterialCards`
Expected: FAIL ("Cannot find module '../MaterialCards'").

- [ ] **Step 3: 구현 — `src/components/MaterialCards.tsx`**

```tsx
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
```

- [ ] **Step 4: 테스트 통과 확인**

Run: `npm run test -- MaterialCards`
Expected: PASS (2 tests).

- [ ] **Step 5: App에 추가 후 렌더 확인 — `src/App.tsx`**

```tsx
import Header from './components/Header';
import Hero from './components/Hero';
import MaterialCards from './components/MaterialCards';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <MaterialCards />
    </div>
  );
}

export default App;
```

Run: `npm run dev` → 카드 4개가 PC 4열 / 태블릿 2열 / 모바일 1열로 표시되면 성공.

- [ ] **Step 6: Commit**

```powershell
git add -A
git commit -m "feat: add MaterialCards with Drive links (new tab)"
```

---

## Task 9: QnaSection 컴포넌트

**Files:**
- Create: `src/components/QnaSection.tsx`

- [ ] **Step 1: 구현 — `src/components/QnaSection.tsx`**

```tsx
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
```

- [ ] **Step 2: App에 추가 후 렌더 확인**

`src/App.tsx`에 `import QnaSection from './components/QnaSection';`를 추가하고 `<MaterialCards />` 아래에 `<QnaSection />`를 배치한다.

Run: `npm run dev` → Q&A 목록·바로가기 버튼·아이콘 배너 3종이 보이면 성공.

- [ ] **Step 3: Commit**

```powershell
git add -A
git commit -m "feat: add Q&A section with banner links"
```

---

## Task 10: Footer 컴포넌트

**Files:**
- Create: `src/components/Footer.tsx`

- [ ] **Step 1: 구현 — `src/components/Footer.tsx`**

```tsx
export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col gap-2 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-slate-700">경상남도교육청 교육과정과</p>
            <p className="mt-1">
              경상남도 창원시 의창구 · Tel. 055-000-0000
            </p>
          </div>
          <p className="text-xs text-slate-400">
            Copyright © Gyeongsangnam-do Office of Education. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: App에 추가 후 렌더 확인**

`src/App.tsx`에 `import Footer from './components/Footer';`를 추가하고 최하단에 `<Footer />`를 배치한다.

Run: `npm run dev` → 하단에 기관 정보와 Copyright이 표시되면 성공.

- [ ] **Step 3: Commit**

```powershell
git add -A
git commit -m "feat: add Footer with organization info"
```

---

## Task 11: 페이지 조립 및 반응형 최종 점검

**Files:**
- Modify: `src/App.tsx`

- [ ] **Step 1: 최종 App 조립 — `src/App.tsx` (전체)**

```tsx
import Header from './components/Header';
import Hero from './components/Hero';
import MaterialCards from './components/MaterialCards';
import QnaSection from './components/QnaSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <MaterialCards />
        <QnaSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
```

- [ ] **Step 2: 반응형 육안 검증**

Run: `npm run dev` → 브라우저 개발자도구의 반응형 모드로 아래를 확인한다.
- **≥1024px**: Hero 2단, 카드 4열, 상단 네비게이션 전체 표시
- **768–1023px**: 카드 2열, Hero 세로 정렬
- **<768px**: 전 섹션 1열, 상단은 햄버거 메뉴로 축소, 열고 닫힘 동작

- [ ] **Step 3: 전체 테스트 실행**

Run: `npm run test`
Expected: 모든 테스트 PASS.

- [ ] **Step 4: Commit**

```powershell
git add -A
git commit -m "feat: assemble landing page and verify responsive layout"
```

---

## Task 12: 최종 빌드 및 성공 기준 확인

**Files:** 없음 (검증 단계)

- [ ] **Step 1: 프로덕션 빌드**

Run: `npm run build`
Expected: 타입 오류·빌드 오류 없이 `dist/` 생성.

- [ ] **Step 2: 빌드 결과 미리보기**

Run: `npm run preview`
Expected: 로컬 주소에서 빌드된 페이지가 개발 모드와 동일하게 표시.

- [ ] **Step 3: 성공 기준 체크리스트 대조 (스펙 §9)**

- [ ] 이미지와 동일한 구조의 랜딩 페이지 표시
- [ ] PC/태블릿/모바일에서 레이아웃 정상
- [ ] 모든 자료 버튼이 `target="_blank"` 새 탭 링크
- [ ] 자료 목록이 `materials.ts`에서 렌더링 (데이터 변경 시 화면 갱신)
- [ ] `npm run build` 오류 없이 통과

- [ ] **Step 4: 최종 Commit**

```powershell
git add -A
git commit -m "chore: finalize curriculum landing page"
```

---

## Self-Review 결과

- **스펙 커버리지:** 스펙 §4 화면 구조(Header/Hero/Timeline/Cards/Q&A/Footer) → Task 5~10, §6 데이터 구조 → Task 4, §7 반응형 → Task 11, §9 성공 기준 → Task 12에서 모두 대응됨.
- **플레이스홀더:** 각 코드 단계에 실제 코드 포함, "TBD/추후" 없음. 자료 링크의 `#`는 스펙에서 의도한 임시 링크(드라이브 URL로 교체 예정)로 명시됨.
- **타입 일관성:** `MaterialCard.icon` 키(clipboard/layout/play/check)가 Task 4 정의와 Task 8 `iconMap`에서 일치. `TimelinePhase.accent` 키(green/orange/purple/brand)가 Task 4와 Task 6 `accentClass`에서 일치.
