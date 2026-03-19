import type { Activity } from '../../api/types';

const CATEGORY_EMOJI: Record<string, string> = {
  outdoor:      '🥾',
  cultural:     '🏛️',
  intellectual: '♟️',
  social:       '🤝',
  fitness:      '🏃',
  culinary:     '🍽️',
  arts:         '🎨',
};

const LEVEL_LABEL: Record<string, string> = {
  low: 'Easy pace', medium: 'Moderate', high: 'Active',
};

interface ActivityCardProps {
  activity: Activity;
}

export function ActivityCard({ activity }: ActivityCardProps) {
  return (
    <div className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <div className="card-header">
        <span className="category-emoji">{CATEGORY_EMOJI[activity.category] ?? '✨'}</span>
        <span className="category-label">{activity.category}</span>
        <span className="best-for">{activity.bestFor}</span>
      </div>
      <h3 className="card-title">{activity.title}</h3>
      <p className="card-desc">{activity.description}</p>
      <div className="card-meta">
        <span>📍 {activity.location}</span>
        <span>⏱ {activity.estimatedDurationHours}h</span>
        <span>💰 {activity.costIls === 'free' ? 'Free' : `₪${activity.costIls}`}</span>
        <span>🏃 {LEVEL_LABEL[activity.activityLevel] ?? activity.activityLevel}</span>
      </div>
      {activity.tags.length > 0 && (
        <div className="card-tags">
          {activity.tags.map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      )}
    </div>
  );
}
