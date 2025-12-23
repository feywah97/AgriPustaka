
export type Role = 'user' | 'assistant';

export interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: Date;
}

export interface LibraryCategory {
  name: string;
  icon: string;
  description: string;
}

export interface FAQEntry {
  id: number;
  kategori: string;
  user_query: string;
  chatbot_response: string;
}
