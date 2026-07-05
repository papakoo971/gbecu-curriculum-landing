import type { TimelinePhase } from './types';

export const timeline: TimelinePhase[] = [
  {
    stage: '준비',
    period: '12월',
    accent: 'green',
    items: [
      { text: '학교교육과정위원회 조직' },
      { text: '국가, 지역 수준 교육과정 분석' },
      { text: '학교 환경 및 교육공동체 요구 분석' },
      { text: '학교 교육과정 성찰' },
    ],
  },
  {
    stage: '편성',
    period: '1~2월',
    accent: 'brand',
    items: [
      { text: '학교 교육과정 기본 방향 설정', sub: ['비전, 목표, 중점 교육활동'] },
      {
        text: '시안 작성',
        sub: [
          '편제, 시수 배당',
          '연간 계획',
          '교과 교육과정 편성',
          '창의적 체험활동 편성',
          '범교과 학습 주제 반영',
        ],
      },
      { text: '심의 확정' },
      { text: '학년 교육과정 편성' },
    ],
  },
  {
    stage: '운영',
    period: '3~12월',
    accent: 'orange',
    items: [
      { text: '교사 수준 교육과정 운영' },
      { text: '교육과정 – 수업 – 평가 일체화' },
    ],
  },
  {
    stage: '평가',
    period: '11~12월',
    accent: 'purple',
    items: [
      { text: '학교 교육과정 평가' },
      { text: '평가 결과 반영' },
    ],
  },
];
