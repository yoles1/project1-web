import { useState } from 'react';
import { InterestPicker } from './InterestPicker';
import { ActivityLevelSelector } from './ActivityLevelSelector';
import { Button } from '../ui/Button';
import { getBrowserLocation, coordsToRegion } from '../../utils/geo';

export interface ProfileFormValues {
  displayName: string;
  age: number;
  gender: string;
  region: string;
  city: string;
  lat: number;
  lng: number;
  interests: string[];
  activityLevel: 'low' | 'medium' | 'high';
  bio: string;
  lookingFor: string;
}

interface ProfileFormProps {
  initialValues?: Partial<ProfileFormValues>;
  onSubmit: (values: ProfileFormValues) => void;
  isLoading?: boolean;
  submitLabel?: string;
}

const DEFAULTS: ProfileFormValues = {
  displayName: '',
  age: 55,
  gender: '',
  region: 'Tel Aviv',
  city: '',
  lat: 32.0853,
  lng: 34.7818,
  interests: [],
  activityLevel: 'medium',
  bio: '',
  lookingFor: '',
};

const REGIONS = ['Tel Aviv', 'Haifa', 'Northern District'];

export function ProfileForm({
  initialValues,
  onSubmit,
  isLoading = false,
  submitLabel = 'Save Profile',
}: ProfileFormProps) {
  const [values, setValues] = useState<ProfileFormValues>({
    ...DEFAULTS,
    ...initialValues,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ProfileFormValues, string>>>({});
  const [locLoading, setLocLoading] = useState(false);
  const [locError, setLocError] = useState<string | null>(null);

  const set = <K extends keyof ProfileFormValues>(key: K, val: ProfileFormValues[K]) => {
    setValues(prev => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: undefined }));
  };

  const handleUseLocation = async () => {
    setLocLoading(true);
    setLocError(null);
    try {
      const coords = await getBrowserLocation();
      const region = coordsToRegion(coords.latitude, coords.longitude);
      setValues(prev => ({
        ...prev,
        region,
        lat: coords.latitude,
        lng: coords.longitude,
      }));
    } catch {
      setLocError('Could not get location. Please select your region manually.');
    } finally {
      setLocLoading(false);
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ProfileFormValues, string>> = {};
    if (!values.displayName.trim()) newErrors.displayName = 'Name is required';
    if (!values.age || values.age < 40) newErrors.age = 'Age must be at least 40';
    if (!values.gender) newErrors.gender = 'Please select a gender';
    if (!values.region) newErrors.region = 'Please select a region';
    if (!values.city.trim()) newErrors.city = 'City is required';
    if (values.interests.length === 0) newErrors.interests = 'Please select at least one interest';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(values);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label className="form-label">Your Name</label>
        <input
          className="form-input"
          type="text"
          placeholder="What should we call you?"
          value={values.displayName}
          onChange={e => set('displayName', e.target.value)}
        />
        {errors.displayName && <span className="form-error">{errors.displayName}</span>}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="form-group">
          <label className="form-label">Age</label>
          <input
            className="form-input"
            type="number"
            min={40}
            max={100}
            value={values.age}
            onChange={e => set('age', parseInt(e.target.value) || 40)}
          />
          {errors.age && <span className="form-error">{errors.age}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Gender</label>
          <select
            className="form-input"
            value={values.gender}
            onChange={e => set('gender', e.target.value)}
          >
            <option value="">Select…</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="non-binary">Non-binary</option>
            <option value="prefer-not-to-say">Prefer not to say</option>
          </select>
          {errors.gender && <span className="form-error">{errors.gender}</span>}
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Region</label>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <select
            className="form-input"
            value={values.region}
            onChange={e => set('region', e.target.value)}
            style={{ flex: 1, minWidth: '180px' }}
          >
            {REGIONS.map(r => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
          <Button
            type="button"
            variant="secondary"
            size="md"
            loading={locLoading}
            onClick={handleUseLocation}
          >
            📍 Use my location
          </Button>
        </div>
        {locError && <span className="form-error">{locError}</span>}
        {errors.region && <span className="form-error">{errors.region}</span>}
      </div>

      <div className="form-group">
        <label className="form-label">City</label>
        <input
          className="form-input"
          type="text"
          placeholder="e.g. Tel Aviv, Haifa, Netanya…"
          value={values.city}
          onChange={e => set('city', e.target.value)}
        />
        {errors.city && <span className="form-error">{errors.city}</span>}
      </div>

      <div className="form-group">
        <label className="form-label">Interests</label>
        <InterestPicker value={values.interests} onChange={v => set('interests', v)} />
        {errors.interests && <span className="form-error">{errors.interests}</span>}
      </div>

      <div className="form-group">
        <label className="form-label">Activity Level</label>
        <ActivityLevelSelector
          value={values.activityLevel}
          onChange={v => set('activityLevel', v as 'low' | 'medium' | 'high')}
        />
      </div>

      <div className="form-group">
        <label className="form-label">About Me <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>(optional)</span></label>
        <textarea
          className="form-input"
          rows={4}
          placeholder="Tell us a little about yourself, your lifestyle, what makes you happy…"
          value={values.bio}
          onChange={e => set('bio', e.target.value)}
          style={{ resize: 'vertical' }}
        />
      </div>

      <div className="form-group">
        <label className="form-label">What I'm Looking For <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>(optional)</span></label>
        <textarea
          className="form-input"
          rows={3}
          placeholder="Describe the kind of companionship or connection you're seeking…"
          value={values.lookingFor}
          onChange={e => set('lookingFor', e.target.value)}
          style={{ resize: 'vertical' }}
        />
      </div>

      <Button type="submit" variant="primary" size="lg" loading={isLoading} style={{ width: '100%' }}>
        {submitLabel}
      </Button>
    </form>
  );
}
