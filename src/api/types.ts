// ── Profiles ──────────────────────────────────────────────────────────────────

export interface UserProfile {
  userId: string;
  displayName: string;
  age: number;
  gender: string;
  region: string;
  city: string;
  lat: number;
  lng: number;
  interests: string[];
  activityLevel: 'low' | 'medium' | 'high';
  bio?: string;
  lookingFor?: string;
  isActive: boolean;
  isVerified: boolean;
  verificationStatus: 'unverified' | 'pending' | 'verified' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface CreateProfileRequest {
  displayName: string;
  age: number;
  gender?: string;
  region: string;
  city: string;
  lat: number;
  lng: number;
  interests: string[];
  activityLevel?: 'low' | 'medium' | 'high';
  bio?: string;
  lookingFor?: string;
}

export interface UpdateProfileRequest {
  displayName?: string;
  region?: string;
  city?: string;
  lat?: number;
  lng?: number;
  interests?: string[];
  activityLevel?: 'low' | 'medium' | 'high';
  bio?: string;
  lookingFor?: string;
  isActive?: boolean;
}

// ── Matching ──────────────────────────────────────────────────────────────────

export interface ScoredMatch {
  userId: string;
  displayName: string;
  age: number;
  region: string;
  activityLevel: string;
  distanceKm: number;
  compatibilityScore: number;
  headline: string;
  sharedThemes: string[];
  activitySuggestion: string;
  conversationStarters: string[];
  lifeStageNote: string;
  confidence: number;
}

export interface MatchResult {
  matchId: string;
  seekerId: string;
  ageMin: number;
  ageMax: number;
  maxDistanceKm: number;
  results: ScoredMatch[];
  resultCount: number;
  pipelineMs: number;
  createdAt: string;
}

export interface MatchRequest {
  seekerId: string;
  ageMin?: number;
  ageMax?: number;
  maxDistanceKm?: number;
  topN?: number;
  skipCache?: boolean;
}

export interface FeedbackRequest {
  matchId: string;
  ratedUserId: string;
  rating: number;
  connected?: boolean;
  feedbackText?: string;
}

// ── Activities ────────────────────────────────────────────────────────────────

export interface Activity {
  activityId: string;
  title: string;
  description: string;
  category: 'outdoor' | 'cultural' | 'intellectual' | 'social' | 'fitness' | 'culinary' | 'arts';
  ageGroup: string;
  activityLevel: 'low' | 'medium' | 'high';
  location: string;
  region: string;
  estimatedDurationHours: number;
  costIls: string;
  bestFor: 'solo' | 'pair' | 'group';
  accessibility?: string;
  tags: string[];
  generatedAt: string;
}

export interface GenerateActivitiesRequest {
  age: number;
  region: string;
  interests: string[];
  activityLevel?: 'low' | 'medium' | 'high';
  count?: number;
  userId?: string;
}

// ── Query ─────────────────────────────────────────────────────────────────────

export interface NlQueryRequest {
  text: string;
  userId?: string;
}
