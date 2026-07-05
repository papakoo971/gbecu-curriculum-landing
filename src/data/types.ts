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
