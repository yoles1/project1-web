// ── Users ─────────────────────────────────────────────────────────────────────
export interface GilioUser {
  userId: string;
  name: string;
  email: string;
  photo?: string;
  age?: number;
  phone?: string;
  role: 'user' | 'creator' | 'admin';
  creatorStatus?: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface UpdateMeRequest {
  age?: number;
  phone?: string;
}

export interface ApplyCreatorRequest {
  description: string;
}

// ── Events ────────────────────────────────────────────────────────────────────
export interface GilioEvent {
  eventId: string;
  title: string;
  description: string;
  date: string;          // ISO 8601
  address: string;
  lat: number;
  lng: number;
  region: string;
  ageMin: number;
  ageMax: number;
  isSinglesEvent: boolean;
  isPrivate: boolean;
  maxParticipants: number;  // 0 = unlimited
  rsvpCount: number;
  contactInfo?: string;     // only present when caller is entitled to see it
  creatorId: string;
  creatorName: string;
  status: 'active' | 'cancelled' | 'full';
  createdAt: string;
  distanceKm?: number;      // computed client-side
}

export interface CreateEventRequest {
  title: string;
  description: string;
  date: string;
  address: string;
  lat: number;
  lng: number;
  region: string;
  ageMin: number;
  ageMax: number;
  isSinglesEvent: boolean;
  isPrivate: boolean;
  maxParticipants: number;
  contactInfo: string;
}

export interface UpdateEventRequest {
  title?: string;
  description?: string;
  date?: string;
  address?: string;
  lat?: number;
  lng?: number;
  ageMin?: number;
  ageMax?: number;
  isSinglesEvent?: boolean;
  maxParticipants?: number;
  contactInfo?: string;
}

export interface BrowseEventsParams {
  lat?: number;
  lng?: number;
  distanceKm?: number;
  ageMin?: number;
  ageMax?: number;
  isSinglesEvent?: boolean;
  region?: string;
  limit?: number;
}

// ── RSVPs ─────────────────────────────────────────────────────────────────────
export interface GilioRsvp {
  rsvpId: string;
  eventId: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhoto?: string;
  userAge?: number;
  userPhone?: string;
  status: 'pending' | 'approved' | 'rejected' | 'confirmed';
  createdAt: string;
}

export interface CreateRsvpRequest {
  eventId: string;
  userPhone?: string;
  userAge?: number;
}
