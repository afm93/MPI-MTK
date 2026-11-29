export type PartId = 'variabel' | 'koefisien' | 'konstanta' | 'suku';

export type ViewState = 'home' | PartId;

export interface PartMeta {
  id: PartId;
  order: number;
  title: string;
  shortTitle: string;
  stemContext: string;
  summary: string;
  keyExample: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  expression?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
