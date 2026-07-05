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

export interface TimelineItem {
  text: string;
  sub?: string[];               // 괄호 하위 항목 (예: "편제, 시수 배당")
}

export interface TimelinePhase {
  stage: string;                // 준비 / 편성 / 운영 / 평가
  period: string;               // 예: "12월", "1~2월"
  accent: 'green' | 'orange' | 'purple' | 'brand';
  items: TimelineItem[];
}

export interface QnaItem {
  question: string;
  href: string;
}
