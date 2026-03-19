import axios from 'axios';
import type {
  UserProfile, CreateProfileRequest, UpdateProfileRequest,
  MatchResult, MatchRequest, FeedbackRequest,
  Activity, GenerateActivitiesRequest,
  NlQueryRequest,
} from './types';

const profileHttp  = axios.create({ baseURL: import.meta.env.VITE_PROFILE_API });
const matchingHttp = axios.create({ baseURL: import.meta.env.VITE_MATCHING_API });
const activityHttp = axios.create({ baseURL: import.meta.env.VITE_ACTIVITY_API });
const queryHttp    = axios.create({ baseURL: import.meta.env.VITE_QUERY_API });

// ── Profiles ──────────────────────────────────────────────────────────────────

export const createProfile = (req: CreateProfileRequest) =>
  profileHttp.post<UserProfile>('/profile', req).then(r => r.data);

export const getProfile = (userId: string) =>
  profileHttp.get<UserProfile>(`/profile/${userId}`).then(r => r.data);

export const updateProfile = (userId: string, req: UpdateProfileRequest) =>
  profileHttp.put<UserProfile>(`/profile/${userId}`, req).then(r => r.data);

export const deleteProfile = (userId: string) =>
  profileHttp.delete(`/profile/${userId}`);

// ── Matching ──────────────────────────────────────────────────────────────────

export const findMatches = (req: MatchRequest) =>
  matchingHttp.post<MatchResult>('/match/find', req).then(r => r.data);

export const getMatch = (matchId: string) =>
  matchingHttp.get<MatchResult>(`/match/${matchId}`).then(r => r.data);

export const submitFeedback = (req: FeedbackRequest) =>
  matchingHttp.post('/match/feedback', req).then(r => r.data);

// ── Activities ────────────────────────────────────────────────────────────────

export const listActivities = (params: { region?: string; activityLevel?: string; limit?: number }) =>
  activityHttp.get<{ activities: Activity[]; count: number }>('/activities', { params }).then(r => r.data);

export const generateActivities = (req: GenerateActivitiesRequest) =>
  activityHttp.post<{ activities: Activity[]; count: number }>('/activities/generate', req).then(r => r.data);

// ── Query ─────────────────────────────────────────────────────────────────────

export const nlQuery = (req: NlQueryRequest) =>
  queryHttp.post('/query', req).then(r => r.data);
