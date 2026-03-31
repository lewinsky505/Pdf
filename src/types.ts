export interface User {
  email: string;
  name: string;
}

export interface PdfHistoryItem {
  id: string;
  filename: string;
  type: 'text' | 'image' | 'combined';
  timestamp: number;
}

export type ViewType = 'text' | 'image' | 'combined' | 'history' | 'settings';

export interface BuilderBlock {
  id: string;
  type: 'text' | 'image';
  content: string;
}
