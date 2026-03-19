import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { submitFeedback } from '../../api/client';
import { Button } from '../ui/Button';

interface FeedbackFormProps {
  matchId: string;
  ratedUserId: string;
  onSubmit?: () => void;
}

export function FeedbackForm({ matchId, ratedUserId, onSubmit }: FeedbackFormProps) {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [connected, setConnected] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const mutation = useMutation({
    mutationFn: () =>
      submitFeedback({
        matchId,
        ratedUserId,
        rating,
        connected,
        feedbackText: feedbackText.trim() || undefined,
      }),
    onSuccess: () => {
      setSubmitted(true);
      onSubmit?.();
    },
  });

  if (submitted) {
    return (
      <div className="success-msg" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <span style={{ fontSize: '1.5rem' }}>✅</span>
        <span>Thank you for your feedback! It helps us improve your matches.</span>
      </div>
    );
  }

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Share Your Feedback</h3>

      <div>
        <p style={{ marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.95rem' }}>
          How would you rate this match?
        </p>
        <div style={{ display: 'flex', gap: '0.25rem' }}>
          {[1, 2, 3, 4, 5].map(star => (
            <button
              key={star}
              type="button"
              className="star-btn"
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(0)}
              onClick={() => setRating(star)}
              aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
            >
              {star <= (hovered || rating) ? '⭐' : '☆'}
            </button>
          ))}
        </div>
        {rating > 0 && (
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            {['', 'Poor match', 'Below average', 'Good match', 'Great match', 'Perfect match!'][rating]}
          </p>
        )}
      </div>

      <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', minHeight: '48px' }}>
        <input
          type="checkbox"
          checked={connected}
          onChange={e => setConnected(e.target.checked)}
          style={{ width: '22px', height: '22px', cursor: 'pointer' }}
        />
        <span style={{ fontWeight: 500 }}>We connected! (met in person or spoke)</span>
      </label>

      <div className="form-group" style={{ marginBottom: 0 }}>
        <label className="form-label">
          Additional feedback <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>(optional)</span>
        </label>
        <textarea
          className="form-input"
          rows={3}
          placeholder="What worked well? What could be better?"
          value={feedbackText}
          onChange={e => setFeedbackText(e.target.value)}
          style={{ resize: 'vertical' }}
        />
      </div>

      {mutation.isError && (
        <p style={{ color: 'var(--error)', fontSize: '0.9rem' }}>
          Failed to submit feedback. Please try again.
        </p>
      )}

      <Button
        type="button"
        variant="primary"
        loading={mutation.isPending}
        disabled={rating === 0}
        onClick={() => mutation.mutate()}
      >
        Submit Feedback
      </Button>
    </div>
  );
}
