export type MaterialCategory = '준비' | '편성' | '운영' | '평가';

export interface MaterialLink {
  label: string;
  description: string;
  href: string;                 // 구글 드라이브 URL (임시: '#')
  type: 'view' | 'download';
}

export interface MaterialCard {
  id: string;
  category: MaterialCategory;
  number: string;               // 01 ~ 04
  title: string;
  subtitle: string;             // 예: "여건 분석 및 비전 설정"
  accent: 'blue' | 'green' | 'orange' | 'purple';
  links: MaterialLink[];
}

export interface TimelineItem {
  text: string;
  sub?: string[];               // 괄호 하위 항목 (예: "편제, 시수 배당")
}

export interface TimelinePhase {
  stage: string;                // 준비 / 편성 / 운영 / 평가
  period: string;               // 예: "12월", "1~2월"
  items: TimelineItem[];
}
