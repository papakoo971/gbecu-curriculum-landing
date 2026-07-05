# 2027 학교교육과정 도움자료 — 랜딩 페이지 설계

- 작성일: 2026-07-05
- 상태: 설계 확정 대기(사용자 검토 중)

## 1. 목적 / 배경

경상남도교육청의 "2027 학교교육과정 도움자료"를 안내·제공하는 웹사이트의 **메인 랜딩 페이지**를 구현한다.
학교 교사가 주 사용자이며, 화면에서 정보를 얻고 자료 버튼을 눌러 구글 드라이브에 올라간 자료를
미리보기/다운로드하는 흐름으로 운용한다.

참고 이미지: `c:\Users\slash\Downloads\KakaoTalk_20260705_215654055.png` (메인 페이지 1장)

## 2. 범위 (Scope)

### 이번 구현에 포함
- 랜딩 페이지 **1개**, **반응형**(PC / 태블릿 / 모바일)
- Header, Hero(+연간 업무 흐름 타임라인), 과정별 자료 카드 4종, Q&A 섹션, Footer
- 자료 버튼 → 구글 드라이브 링크를 **새 탭**으로 열기(현재는 교체용 임시 링크)

### 이번 구현에서 제외 (Out of Scope)
- 상단 메뉴(교육과정 준비 / 편성 / 운영 / 평가 및 환류 / 자료실 / 참고 사례 / Q&A)의 **하위 페이지**
  → 메뉴는 시각적으로만 표시하며 홈 탭만 활성 상태
- 로그인, 관리자 업로드, 백엔드/데이터베이스
- Google Drive API 자동 목록화 (자료 수십 개 이하·가끔 변경이므로 불필요)
- 실제 검색 기능 (검색창은 UI만)

## 3. 기술 스택

| 항목 | 선택 | 이유 |
|------|------|------|
| 프레임워크 | React + Vite | 카드·타임라인을 데이터 기반 반복 렌더링, 빠른 개발 |
| 스타일 | Tailwind CSS | 이미지의 색상·간격·카드 레이아웃 정밀 재현 |
| 자료 데이터 | TS 데이터 파일(`src/data/materials.ts`) | 자료 목록을 코드로 관리, 드라이브 링크만 붙임 |
| 폰트 | Pretendard | 공공기관에서 널리 쓰는 무료 한글 폰트 |
| 배포(예정) | Netlify / GitHub Pages | 서버 불필요, 무료 정적 배포 |

라우팅 라이브러리는 사용하지 않는다(단일 페이지).

## 4. 화면 구조 (위 → 아래)

```
Header   로고 | 네비게이션(홈 활성) | 검색창(UI만)        ← sticky
Hero     좌: 2027 타이틀 + 서브문구 + 일러스트
         우: "연간 업무 흐름" 4단계 타임라인 카드
Cards    과정별 자료 바로가기 4개 (준비/편성/운영/평가)
Q&A      자주 묻는 질문 + 바로가기 버튼 + 아이콘 배너
Footer   기관정보 · 주소 · 전화 · Copyright
```

## 5. 컴포넌트 분리

- `Header` — 로고, 네비게이션(홈만 활성 스타일), 검색창(비기능 UI), 모바일 햄버거
- `Hero` — 좌측 타이틀 블록 + 우측 `Timeline`
- `Timeline` — 4단계(전년 12월 / 1~2월 / 3~12월 / 11~12월) 색상 구분 박스, 데이터 렌더링
- `MaterialCards` — 4개 카드, `materials.ts` 기반 반복 렌더링
- `QnaSection` — 질문 목록 + 바로가기 버튼 + 아이콘 배너
- `Footer` — 기관 정보

각 컴포넌트는 자체 파일로 분리하고, 표시 데이터는 props/데이터 파일로 주입한다.

## 6. 데이터 구조

```ts
// src/data/materials.ts
export type MaterialCategory = '준비' | '편성' | '운영' | '평가';

export interface MaterialLink {
  label: string;             // 예: "관련 자료 보기"
  href: string;              // 구글 드라이브 URL (임시: '#')
  type: 'view' | 'download'; // 새 탭 열기 방식 표기용
}

export interface MaterialCard {
  id: string;
  category: MaterialCategory;
  title: string;
  description: string;
  icon: string;              // 아이콘 식별자
  links: MaterialLink[];
}
```

```ts
// src/data/timeline.ts
export interface TimelinePhase {
  period: string;   // 예: "전년 12월"
  color: string;    // 단계 색상 토큰
  items: string[];  // 업무 항목 목록
}
```

자료 버튼은 `<a target="_blank" rel="noopener noreferrer">`로 렌더링한다.
자료 추가/변경은 이 데이터 파일만 수정한다.

## 7. 반응형 규칙

- **PC(≥1024px)**: 이미지와 동일. Hero 2단, 카드 4열
- **태블릿(768–1023px)**: 카드 2열, Hero 세로 정렬
- **모바일(<768px)**: 전부 1열, 네비게이션은 햄버거 메뉴로 축소

## 8. 디자인 방향

이미지의 파란색 계열 톤 · 카드형 레이아웃 · 타임라인 색상 구분을 충실히 재현한다.
원본 이미지 해상도가 낮아 세부 문구·색상은 공공기관 톤에 맞게 자연스럽게 다듬는다.

## 9. 성공 기준 (Acceptance Criteria)

1. `npm run dev`로 로컬 실행 시 이미지와 동일한 구조의 랜딩 페이지가 표시된다.
2. PC / 태블릿 / 모바일 폭에서 레이아웃이 깨지지 않는다(위 반응형 규칙 충족).
3. 모든 자료 버튼이 새 탭 링크(`target="_blank"`)로 동작한다(현재는 임시 `#`).
4. 자료 목록이 `materials.ts` 데이터에서 렌더링되어, 데이터만 바꿔도 화면이 갱신된다.
5. `npm run build`가 오류 없이 통과한다.

## 10. 향후 확장 (참고, 이번 범위 아님)

- 상단 메뉴별 하위 자료 목록 페이지 (React Router 추가)
- 자료가 많아질 경우 Google Drive API 자동 목록화
- 실제 검색 기능
