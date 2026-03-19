import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import { findMatches, getMatch } from '../api/client';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { MatchCard } from '../components/matches/MatchCard';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { EmptyState } from '../components/ui/EmptyState';
import { ErrorMessage } from '../components/ui/ErrorMessage';
import { Button } from '../components/ui/Button';
import type { ScoredMatch } from '../api/types';

const LAST_MATCH_KEY = 'agelink_last_match_id';

export function MatchesPage() {
  const navigate = useNavigate();
  const { userId } = useCurrentUser();

  const [ageMin, setAgeMin] = useState(45);
  const [ageMax, setAgeMax] = useState(75);
  const [maxDistanceKm, setMaxDistanceKm] = useState(50);
  const [topN, setTopN] = useState(10);
  const [results, setResults] = useState<ScoredMatch[]>([]);
  const [pipelineMs, setPipelineMs] = useState<number | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const lastMatchId = localStorage.getItem(LAST_MATCH_KEY);

  // Load previous match results on mount
  const { isLoading: loadingPrev, data: prevMatchData } = useQuery({
    queryKey: ['match', lastMatchId],
    queryFn: () => getMatch(lastMatchId!),
    enabled: !!lastMatchId && !hasSearched,
  });

  // Populate results from previous match when loaded
  if (prevMatchData && !hasSearched && results.length === 0) {
    setResults(prevMatchData.results);
    setPipelineMs(prevMatchData.pipelineMs);
  }

  const mutation = useMutation({
    mutationFn: () =>
      findMatches({
        seekerId: userId!,
        ageMin,
        ageMax,
        maxDistanceKm,
        topN,
      }),
    onSuccess: (data) => {
      setResults(data.results);
      setPipelineMs(data.pipelineMs);
      setHasSearched(true);
      localStorage.setItem(LAST_MATCH_KEY, data.matchId);
    },
  });

  const handleCardClick = (match: ScoredMatch) => {
    navigate(`/matches/${match.userId}`, { state: match });
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Find Your Matches ❤️</h1>

      {/* Filter Panel */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2 className="section-title">Search Filters</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Min Age</label>
            <input
              type="number"
              className="form-input"
              min={40}
              max={ageMax - 1}
              value={ageMin}
              onChange={e => setAgeMin(parseInt(e.target.value) || 45)}
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Max Age</label>
            <input
              type="number"
              className="form-input"
              min={ageMin + 1}
              max={100}
              value={ageMax}
              onChange={e => setAgeMax(parseInt(e.target.value) || 75)}
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Show Top</label>
            <select
              className="form-input"
              value={topN}
              onChange={e => setTopN(parseInt(e.target.value))}
            >
              <option value={5}>5 matches</option>
              <option value={10}>10 matches</option>
              <option value={20}>20 matches</option>
            </select>
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: '1.25rem' }}>
          <label className="form-label">
            Max Distance: <strong>{maxDistanceKm} km</strong>
          </label>
          <input
            type="range"
            min={10}
            max={200}
            step={5}
            value={maxDistanceKm}
            onChange={e => setMaxDistanceKm(parseInt(e.target.value))}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <span>10 km</span>
            <span>200 km</span>
          </div>
        </div>

        <div className="info-block" style={{ marginBottom: '1.25rem', fontSize: '0.9rem' }}>
          <p>🤖 Claude AI scores each match — allow 10–30 seconds for results.</p>
        </div>

        <Button
          variant="primary"
          size="lg"
          loading={mutation.isPending}
          onClick={() => mutation.mutate()}
          style={{ width: '100%' }}
        >
          Find Matches ❤️
        </Button>

        {mutation.isError && (
          <div style={{ marginTop: '1rem' }}>
            <ErrorMessage message="Could not find matches. Please check that the matching service is running." />
          </div>
        )}
      </div>

      {/* Results */}
      {(mutation.isPending || loadingPrev) && <LoadingSpinner />}

      {!mutation.isPending && !loadingPrev && results.length > 0 && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              {results.length} Match{results.length !== 1 ? 'es' : ''} Found
            </h2>
            {pipelineMs !== null && (
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                ⚡ Processed in {(pipelineMs / 1000).toFixed(1)}s
              </span>
            )}
          </div>
          <div className="grid-2">
            {results.map(match => (
              <MatchCard
                key={match.userId}
                match={match}
                onClick={() => handleCardClick(match)}
              />
            ))}
          </div>
        </div>
      )}

      {!mutation.isPending && !loadingPrev && hasSearched && results.length === 0 && (
        <EmptyState
          emoji="🔍"
          title="No matches found"
          message="Try widening your age range or increasing the distance. You can also update your profile with more interests."
        />
      )}

      {!mutation.isPending && !loadingPrev && !hasSearched && results.length === 0 && !lastMatchId && (
        <EmptyState
          emoji="❤️"
          title="Ready to find your match?"
          message="Set your preferences above and click Find Matches to see who AI thinks is perfect for you."
        />
      )}
    </div>
  );
}
