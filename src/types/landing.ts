export interface NavLinkItem {
  label: string;
  href: string;
  sectionId?: string;
}

export interface HeroStatItem {
  value: string;
  label: string;
}

export type HeroSubjectKey = "Matematika" | "Fisika" | "Kimia";

export interface HeroSubjectPreview {
  key: HeroSubjectKey;
  topic: string;
  summary: string;
  metric: string;
}

export interface HighlightItem {
  id: string;
  label: string;
  iconName: "box" | "target" | "book" | "sparkles";
}

export interface WhyUsItem {
  id: string;
  title: string;
  description: string;
  iconName: "cube" | "compass" | "trending";
  accentTone: "blue" | "orange" | "emerald";
}

export interface SubjectProgressItem {
  name: string;
  progress: number;
  topicCount: string;
  barClass: string;
  chapters: string[];
}

export interface FormulaPreviewItem {
  id: string;
  title: string;
  category: string;
  formula: string;
  duration: string;
}

export interface StudyDayMetric {
  day: string;
  minutes: number;
  heightPercent: number;
  isToday?: boolean;
}

export interface FooterColumn {
  heading: string;
  links: NavLinkItem[];
}
