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
