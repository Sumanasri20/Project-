export type Language = 'en' | 'te' | 'hi';

export type AwarenessCategory = 'anti-dowry' | 'equality' | 'superstition' | 'general' | 'health' | 'education';

export interface LocalizedString {
  en: string;
  te: string;
  hi: string;
}

export interface MythFactItem {
  id: string;
  category: 'anti-dowry' | 'equality' | 'superstition' | 'health';
  myth: LocalizedString;
  fact: LocalizedString;
  evidenceSource: string;
  published?: boolean;
  isCommunity?: boolean;
  createdBy?: string;
}

export interface StoryItem {
  id: string;
  authorUid: string;
  alias: string;
  category: 'anti-dowry' | 'equality' | 'superstition' | 'general';
  language: Language;
  title: string;
  content: string;
  status: 'pending' | 'approved' | 'rejected';
  moderatorNote?: string;
  supportCount: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CampaignItem {
  id: string;
  slug: string;
  category: 'anti-dowry' | 'equality' | 'superstition' | 'education';
  title: LocalizedString;
  summary: LocalizedString;
  pledgeStatement: LocalizedString;
  goalPledges: number;
  pledgeCount: number;
  active: boolean;
  imageUrl?: string;
  isFirestoreBacked?: boolean;
}

export interface QuizQuestion {
  id: string;
  category: 'anti-dowry' | 'equality' | 'superstition';
  question: LocalizedString;
  options: {
    en: string[];
    te: string[];
    hi: string[];
  };
  correctIndex: number;
  explanation: LocalizedString;
}

export interface QuizAttemptItem {
  id: string;
  uid: string;
  topic: 'all' | 'anti-dowry' | 'equality' | 'superstition';
  score: number;
  totalQuestions: number;
  language: Language;
  createdAt?: unknown;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  preferredLanguage: Language;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AdminRoleRecord {
  uid: string;
  email: string;
  grantedBy: string;
  createdAt?: unknown;
}
