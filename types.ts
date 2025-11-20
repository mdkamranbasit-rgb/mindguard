export enum UserCategory {
  STUDENT = 'Student',
  PROFESSIONAL = 'Working Professional',
  RELATIONSHIP = 'Relationship Partner',
  FARMER = 'Farmer',
  BUSINESS_OWNER = 'Business Owner',
  LEGAL = 'Legal Worker',
  OTHER = 'Other'
}

export interface JournalEntry {
  id: string;
  date: string;
  timestamp: number;
  mood: number; // 1-10
  text: string;
  riskScore: number; // 0-100
  sentimentSummary: string;
  recommendations: string[];
}

export interface UserProfile {
  name: string;
  category: UserCategory;
  onboardingComplete: boolean;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface AnalysisResult {
  riskScore: number;
  sentimentSummary: string;
  recommendations: string[];
}

export type ViewState = 'onboarding' | 'dashboard' | 'checkin' | 'motivation' | 'chat';
