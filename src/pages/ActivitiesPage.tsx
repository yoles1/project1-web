import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { listActivities, generateActivities } from '../api/client';
import { useLocation } from '../hooks/useLocation';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { useQuery as useProfileQuery } from '@tanstack/react-query';
import { getProfile } from '../api/client';
import { ActivityCard } from '../components/activities/ActivityCard';
import { ActivityFilters } from '../components/activities/ActivityFilters';
import { InterestPicker } from '../components/profile/InterestPicker';
import { ActivityLevelSelector } from '../components/profile/ActivityLevelSelector';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { EmptyState } from '../components/ui/EmptyState';
import { ErrorMessage } from '../components/ui/ErrorMessage';
import { Button } from '../components/ui/Button';

type Tab = 'nearby' | 'generate';

export function ActivitiesPage() {
  const [activeTab, setActiveTab] = useState<Tab>('nearby');
  const [levelFilter, setLevelFilter] = useState('');

  // Generate tab state
  const [genAge, setGenAge] = useState(55);
  const [genInterests, setGenInterests] = useState<string[]>([]);
  const [genLevel, setGenLevel] = useState('medium');
  const [genCount, setGenCount] = useState(5);

  const { region, loading: locLoading, error: locError } = useLocation();
  const { userId } = useCurrentUser();

  // Pre-fill generate form from profile
  const { data: profileData } = useProfileQuery({
    queryKey: ['profile', userId],
    queryFn: () => getProfile(userId!),
    enabled: !!userId,
  });

  // Sync profile data into generate form fields once loaded
  if (profileData && genInterests.length === 0) {
    setGenAge(profileData.age);
    setGenInterests(profileData.interests);
    setGenLevel(profileData.activityLevel);
  }

  const { data, isLoading, isError } = useQuery({
    queryKey: ['activities', region, levelFilter],
    queryFn: () =>
      listActivities({
        region: region!,
        activityLevel: levelFilter || undefined,
        limit: 20,
      }),
    enabled: !!region && activeTab === 'nearby',
  });

  const generateMutation = useMutation({
    mutationFn: () =>
      generateActivities({
        age: genAge,
        region: region ?? 'Tel Aviv',
        interests: genInterests,
        activityLevel: genLevel as 'low' | 'medium' | 'high',
        count: genCount,
        userId: userId ?? undefined,
      }),
  });

  return (
    <div className="page-container">
      <h1 className="page-title">Activities</h1>

      <div className="tabs">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'nearby' ? 'active' : ''}`}
          onClick={() => setActiveTab('nearby')}
        >
          📍 Near Me
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'generate' ? 'active' : ''}`}
          onClick={() => setActiveTab('generate')}
        >
          ✨ Generate for Me
        </button>
      </div>

      {/* Near Me Tab */}
      {activeTab === 'nearby' && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
            {locLoading && <span className="muted">📍 Detecting location…</span>}
            {region && !locLoading && <span style={{ fontWeight: 600 }}>📍 {region}</span>}
            {locError && <span className="muted" style={{ fontStyle: 'italic' }}>{locError}</span>}
          </div>

          <ActivityFilters value={levelFilter} onChange={setLevelFilter} />

          {isLoading && <LoadingSpinner />}

          {isError && (
            <ErrorMessage message="Could not load activities. Is the Activity Service running?" />
          )}

          {!isLoading && !isError && data?.activities.length === 0 && (
            <EmptyState
              emoji="🗺️"
              title="No activities found"
              message="Try changing the filter or try the Generate tab for personalized AI suggestions."
            />
          )}

          {!isLoading && !isError && data && data.activities.length > 0 && (
            <div>
              <p className="muted" style={{ marginBottom: '1rem' }}>
                {data.count} activit{data.count !== 1 ? 'ies' : 'y'} found
              </p>
              <div className="grid-2">
                {data.activities.map(a => (
                  <ActivityCard key={a.activityId} activity={a} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Generate Tab */}
      {activeTab === 'generate' && (
        <div>
          <div className="card" style={{ marginBottom: '2rem' }}>
            <h2 className="section-title">Generate Personalised Activities</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
              Tell us about yourself and we'll use AI to suggest activities perfect for you.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Your Age</label>
                <input
                  type="number"
                  className="form-input"
                  min={40}
                  max={100}
                  value={genAge}
                  onChange={e => setGenAge(parseInt(e.target.value) || 55)}
                />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">How Many?</label>
                <select
                  className="form-input"
                  value={genCount}
                  onChange={e => setGenCount(parseInt(e.target.value))}
                >
                  <option value={3}>3 activities</option>
                  <option value={5}>5 activities</option>
                  <option value={10}>10 activities</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Interests</label>
              <InterestPicker value={genInterests} onChange={setGenInterests} />
            </div>

            <div className="form-group">
              <label className="form-label">Activity Level</label>
              <ActivityLevelSelector value={genLevel} onChange={setGenLevel} />
            </div>

            <Button
              variant="primary"
              size="lg"
              loading={generateMutation.isPending}
              onClick={() => generateMutation.mutate()}
              style={{ width: '100%', marginTop: '0.5rem' }}
            >
              ✨ Generate Activities
            </Button>

            {generateMutation.isError && (
              <div style={{ marginTop: '1rem' }}>
                <ErrorMessage message="Could not generate activities. Please try again." />
              </div>
            )}
          </div>

          {generateMutation.isPending && <LoadingSpinner />}

          {generateMutation.isSuccess && generateMutation.data && (
            <div>
              <p className="muted" style={{ marginBottom: '1rem' }}>
                ✨ {generateMutation.data.count} personalised activit{generateMutation.data.count !== 1 ? 'ies' : 'y'} generated
              </p>
              <div className="grid-2">
                {generateMutation.data.activities.map(a => (
                  <ActivityCard key={a.activityId} activity={a} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
