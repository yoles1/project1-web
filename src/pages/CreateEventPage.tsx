import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { createEvent } from '../api/client';
import type { CreateEventRequest } from '../api/types';
import { ErrorMessage } from '../components/ui/ErrorMessage';

const ISRAELI_CITIES = [
  { name: 'Tel Aviv',       lat: 32.0853, lng: 34.7818, region: 'Tel Aviv' },
  { name: 'Jerusalem',      lat: 31.7683, lng: 35.2137, region: 'Jerusalem' },
  { name: 'Haifa',          lat: 32.7940, lng: 34.9896, region: 'Haifa' },
  { name: 'Beer Sheva',     lat: 31.2518, lng: 34.7915, region: 'South' },
  { name: 'Netanya',        lat: 32.3215, lng: 34.8532, region: 'Center' },
  { name: 'Rishon LeZion',  lat: 31.9730, lng: 34.7925, region: 'Center' },
];

export function CreateEventPage() {
  const navigate = useNavigate();
  const [title,           setTitle]           = useState('');
  const [description,     setDescription]     = useState('');
  const [date,            setDate]            = useState('');
  const [address,         setAddress]         = useState('');
  const [selectedCity,    setSelectedCity]    = useState(ISRAELI_CITIES[0]);
  const [ageMin,          setAgeMin]          = useState(18);
  const [ageMax,          setAgeMax]          = useState(99);
  const [isSinglesEvent,  setIsSinglesEvent]  = useState(false);
  const [isPrivate,       setIsPrivate]       = useState(false);
  const [maxParticipants, setMaxParticipants] = useState(0);
  const [contactInfo,     setContactInfo]     = useState('');

  const mutation = useMutation({
    mutationFn: (req: CreateEventRequest) => createEvent(req),
    onSuccess: () => navigate('/my-events'),
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    mutation.mutate({
      title, description, date,
      address: address || selectedCity.name,
      lat: selectedCity.lat, lng: selectedCity.lng,
      region: selectedCity.region,
      ageMin, ageMax, isSinglesEvent, isPrivate, maxParticipants, contactInfo,
    });
  }

  const field: React.CSSProperties = {
    width: '100%', padding: '0.75rem', borderRadius: '8px',
    border: '1px solid var(--border)', background: 'var(--bg-card)',
    color: 'var(--text)', fontSize: '1rem',
  };

  return (
    <div className="page-container">
      <div style={{ maxWidth: '640px', margin: '0 auto' }}>
        <h1 className="page-title">Create Event</h1>
        {mutation.isError && <div style={{ marginBottom: '1rem' }}><ErrorMessage message="Failed to create event. Please try again." /></div>}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.3rem', fontWeight: 500 }}>Title *</label>
            <input required value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Wine tasting evening" style={field} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.3rem', fontWeight: 500 }}>Description *</label>
            <textarea required value={description} onChange={e => setDescription(e.target.value)} rows={4}
              placeholder="Tell people what to expect…" style={{ ...field, resize: 'vertical' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.3rem', fontWeight: 500 }}>Date & Time *</label>
            <input required type="datetime-local" value={date} onChange={e => setDate(e.target.value)} style={field} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.3rem', fontWeight: 500 }}>City *</label>
            <select value={selectedCity.name} onChange={e => setSelectedCity(ISRAELI_CITIES.find(c => c.name === e.target.value)!)} style={field}>
              {ISRAELI_CITIES.map(c => <option key={c.name}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.3rem', fontWeight: 500 }}>Venue / Address</label>
            <input value={address} onChange={e => setAddress(e.target.value)} placeholder="Street address or venue name" style={field} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.3rem', fontWeight: 500 }}>Age range</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <input type="number" min="18" max="99" value={ageMin} onChange={e => setAgeMin(+e.target.value)} style={{ ...field, width: '80px', textAlign: 'center' }} />
              <span style={{ color: 'var(--text-muted)' }}>–</span>
              <input type="number" min="18" max="120" value={ageMax} onChange={e => setAgeMax(+e.target.value)} style={{ ...field, width: '80px', textAlign: 'center' }} />
            </div>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.3rem', fontWeight: 500 }}>Max participants (0 = unlimited)</label>
            <input type="number" min="0" value={maxParticipants} onChange={e => setMaxParticipants(+e.target.value)} style={{ ...field, width: '120px' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
              <input type="checkbox" checked={isSinglesEvent} onChange={e => setIsSinglesEvent(e.target.checked)} style={{ width: '18px', height: '18px' }} />
              <span>Singles event — for meeting new people</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
              <input type="checkbox" checked={isPrivate} onChange={e => setIsPrivate(e.target.checked)} style={{ width: '18px', height: '18px' }} />
              <span>Private — you approve each applicant</span>
            </label>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.3rem', fontWeight: 500 }}>
              Contact info *
              <span style={{ fontWeight: 400, color: 'var(--text-muted)', fontSize: '0.85rem', marginLeft: '0.5rem' }}>
                (shown to {isPrivate ? 'approved applicants' : 'anyone who RSVPs'})
              </span>
            </label>
            <input required value={contactInfo} onChange={e => setContactInfo(e.target.value)}
              placeholder="WhatsApp group link, phone number, email…" style={field} />
          </div>
          <button type="submit" disabled={mutation.isPending}
            style={{ padding: '0.875rem', borderRadius: '8px', background: 'var(--primary)', color: '#fff', border: 'none', fontWeight: 700, fontSize: '1rem', cursor: 'pointer' }}>
            {mutation.isPending ? 'Creating…' : 'Create Event →'}
          </button>
        </form>
      </div>
    </div>
  );
}
