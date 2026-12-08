export type AnalysisStatus =
  | 'PENDING'
  | 'PROCESSING'
  | 'COMPLETED'
  | 'FAILED'
  | 'SKIPPED_PRIVATE_MODE'
  | 'DISTRESS_SAFEGUARD';

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  preferredLanguage: string;
  timezone: string;
  bio?: string;
  createdAt: string;
}

export interface UserConsents {
  cloudAiConsent: boolean;
  voiceTranscriptionConsent: boolean;
  privacyPolicyAccepted: boolean;
  consentUpdatedAt?: string;
}

export interface UserSettings {
  theme: 'dark' | 'light';
  privateMode: boolean;
  weeklyReflectionNotifications: boolean;
  reminderTime?: string;
}

export interface AuthUserResponse {
  profile: UserProfile;
  consents: UserConsents;
  settings: UserSettings;
}

export interface AuthResponse {
  token: string;
  expiresInMs: number;
  user: AuthUserResponse;
}

export interface MoodAnalysis {
  id: string;
  primaryEmotion?: string;
  intensity?: number;
  themes: string[];
  summary?: string;
  reflectionQuestion?: string;
  suggestion?: string;
  distressFlagged: boolean;
  distressMessage?: string;
  modelUsed?: string;
  errorMessage?: string;
  analyzedAt?: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  moodRating?: number;
  sleepTag?: string;
  exerciseTag?: string;
  tags: string[];
  isDraft: boolean;
  source: 'TYPED' | 'VOICE';
  analysisStatus: AnalysisStatus;
  analysis?: MoodAnalysis;
  createdAt: string;
  updatedAt: string;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface MoodTrendPoint {
  date: string;
  averageMood: number | null;
  entryCount: number;
  dominantEmotion?: string;
}

export interface EmotionCount {
  emotion: string;
  count: number;
}

export interface ThemeCount {
  theme: string;
  count: number;
}

export interface DashboardSummary {
  averageMood: number | null;
  totalEntries: number;
  weeklyEntryCount: number;
  topRecurringTheme: string | null;
  emotionBreakdown: EmotionCount[];
  topThemes: ThemeCount[];
  recentEntries: JournalEntry[];
  latestWeeklyReflection?: WeeklyReflection;
  aiConfigured: boolean;
}

export interface WeeklyReflection {
  id: string;
  weekStartDate: string;
  weekEndDate: string;
  emotionalOverview: string;
  commonThemes: string[];
  positivePatterns: string[];
  difficultMoments: string[];
  reflectionQuestions: string[];
  supportiveSuggestions: string[];
  entryCount: number;
  modelUsed?: string;
  createdAt: string;
}
