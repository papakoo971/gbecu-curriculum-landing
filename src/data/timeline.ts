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
