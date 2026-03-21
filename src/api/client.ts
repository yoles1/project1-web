import axios, { type AxiosInstance } from 'axios';
import type {
  GilioUser, UpdateMeRequest, ApplyCreatorRequest,
  GilioEvent, CreateEventRequest, UpdateEventRequest, BrowseEventsParams,
  GilioRsvp, CreateRsvpRequest,
} from './types';
import { getAuthToken } from '../utils/storage';

function withAuth(instance: AxiosInstance): AxiosInstance {
  instance.interceptors.request.use(config => {
    const token = getAuthToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });
  return instance;
}

const profileHttp  = withAuth(axios.create({ baseURL: import.meta.env.VITE_PROFILE_API }));
const activityHttp = withAuth(axios.create({ baseURL: import.meta.env.VITE_ACTIVITY_API }));

// ── Users ─────────────────────────────────────────────────────────────────────
export const getMe = () =>
  profileHttp.get<GilioUser>('/users/me').then(r => r.data);
export const updateMe = (req: UpdateMeRequest) =>
  profileHttp.put<GilioUser>('/users/me', req).then(r => r.data);
export const applyCreator = (req: ApplyCreatorRequest) =>
  profileHttp.post('/users/apply-creator', req);
export const getPendingCreators = () =>
  profileHttp.get<GilioUser[]>('/users/pending-creators').then(r => r.data);
export const approveCreator = (userId: string) =>
  profileHttp.post(`/users/${userId}/approve-creator`);
export const rejectCreator = (userId: string) =>
  profileHttp.post(`/users/${userId}/reject-creator`);
export const setUserRole = (userId: string, role: string) =>
  profileHttp.post(`/users/${userId}/set-role`, { role });

// ── Events ────────────────────────────────────────────────────────────────────
export const browseEvents = (params: BrowseEventsParams) =>
  activityHttp.get<{ events: GilioEvent[]; count: number }>('/events', { params }).then(r => r.data);
export const createEvent = (req: CreateEventRequest) =>
  activityHttp.post<GilioEvent>('/events', req).then(r => r.data);
export const getMyEvents = () =>
  activityHttp.get<{ events: GilioEvent[]; count: number }>('/events/my').then(r => r.data);
export const getEvent = (eventId: string) =>
  activityHttp.get<GilioEvent>(`/events/${eventId}`).then(r => r.data);
export const updateEvent = (eventId: string, req: UpdateEventRequest) =>
  activityHttp.put<GilioEvent>(`/events/${eventId}`, req).then(r => r.data);
export const cancelEvent = (eventId: string) =>
  activityHttp.delete(`/events/${eventId}`);
export const getEventRsvps = (eventId: string) =>
  activityHttp.get<GilioRsvp[]>(`/events/${eventId}/rsvps`).then(r => r.data);
export const updateRsvpStatus = (eventId: string, rsvpId: string, status: string) =>
  activityHttp.put(`/events/${eventId}/rsvps/${rsvpId}`, { status });

// ── RSVPs ─────────────────────────────────────────────────────────────────────
export const rsvpToEvent = (req: CreateRsvpRequest) =>
  activityHttp.post<GilioRsvp>('/rsvps', req).then(r => r.data);
export const getMyRsvps = () =>
  activityHttp.get<GilioRsvp[]>('/rsvps/my').then(r => r.data);
export const cancelRsvp = (rsvpId: string) =>
  activityHttp.delete(`/rsvps/${rsvpId}`);
