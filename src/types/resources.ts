export type SubjectKey = "Matematika" | "Fisika" | "Kimia";

export type SubjectFilter = "Semua" | SubjectKey;

export type ResourceTab = "formulas" | "videos";

export interface FormulaItem {
  id: string;
  subject: SubjectKey;
  topic: string;
  title: string;
  expression: string;
  variables: string;
  note: string;
  isCustom?: boolean;
}

export interface NewFormulaInput {
  subject: SubjectKey;
  topic: string;
  title: string;
  expression: string;
  variables: string;
  note?: string;
}

export interface VideoItem {
  id: string;
  subject: SubjectKey;
  topic: string;
  title: string;
  channel: string;
  duration: string;
  youtubeId: string;
  summary: string;
  isCustom?: boolean;
}

export interface NewVideoInput {
  subject: SubjectKey;
  topic: string;
  title: string;
  channel: string;
  duration: string;
  youtubeUrlOrId: string;
  summary: string;
}
