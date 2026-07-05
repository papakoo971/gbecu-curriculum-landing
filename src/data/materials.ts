import type { MaterialCard } from './types';

export const materials: MaterialCard[] = [
  {
    id: 'prepare',
    category: '준비',
    number: '01',
    title: '교육과정 준비',
    subtitle: '여건 분석 및 비전 설정',
    accent: 'blue',
    links: [
      {
        label: '관련 자료 및 양식',
        description: '학교여건분석, 설문지, 비전 수립 등',
        href: 'https://drive.google.com/drive/folders/1GCQNHgCUpHA9c35tNRCo-WF13812h0gL',
        type: 'view',
      },
      {
        label: '참고 사례',
        description: '학교 여건 분석 및 비전 수립 사례',
        href: 'https://drive.google.com/drive/folders/1_ooqiskFJC0-jJbA6J960ZvZq28ZBi_U',
        type: 'view',
      },
    ],
  },
  {
    id: 'organize',
    category: '편성',
    number: '02',
    title: '교육과정 편성',
    subtitle: '계획 수립 및 편성',
    accent: 'green',
    links: [
      {
        label: '관련 자료 및 양식',
        description: '교육과정 편성표, 시수 편성, 학교자율시간 등',
        href: 'https://drive.google.com/drive/folders/1AD6FaX4Nwh0eQ9dF_4aGL2IIz91UC5Bg',
        type: 'view',
      },
      {
        label: '참고 사례',
        description: '학교교육과정 편성 및 운영 계획 사례',
        href: 'https://drive.google.com/drive/folders/1i6FvDTiHVod5wXx1KG72FIa1gimznlih',
        type: 'view',
      },
    ],
  },
  {
    id: 'operate',
    category: '운영',
    number: '03',
    title: '교육과정 운영',
    subtitle: '교수 · 학습 및 지원',
    accent: 'orange',
    links: [
      {
        label: '관련 자료 및 양식',
        description: '수업 계획, 학년교육과정, 창의적 체험활동 등',
        href: 'https://drive.google.com/drive/folders/1eJf5q1xwSNiLA8MSzhUWSsFmmfonYQXe',
        type: 'view',
      },
      {
        label: '참고 사례',
        description: '수업 운영, 학교자율시간 운영 사례',
        href: 'https://drive.google.com/drive/folders/1Kk3K2KB5lLKwEeHrF1lb5tDzd-WBT5gG',
        type: 'view',
      },
    ],
  },
  {
    id: 'evaluate',
    category: '평가',
    number: '04',
    title: '평가 및 환류',
    subtitle: '평가 분석 및 개선',
    accent: 'purple',
    links: [
      {
        label: '관련 자료 및 양식',
        description: '평가 계획, 평가 도구, 결과 분석 등',
        href: 'https://drive.google.com/drive/folders/1GFsiJpZKM7crmko1YngB-Td1mmrIPwqq',
        type: 'view',
      },
      {
        label: '참고 사례',
        description: '평가 및 환류 운영 사례',
        href: 'https://drive.google.com/drive/folders/1Qu8GFte2oaG3bMDrCFS-hlFHMsId6CVU',
        type: 'view',
      },
    ],
  },
];
