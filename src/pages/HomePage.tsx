import { Link } from 'react-router-dom';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { Button } from '../components/ui/Button';

const FEATURES = [
  {
    emoji: '🤖',
    title: 'AI-Powered Matching',
    desc: 'Our AI analyzes your interests, lifestyle, and personality to find people who truly complement you — not just shared hobbies.',
  },
  {
    emoji: '🗺️',
    title: 'Activities Near You',
    desc: 'Discover curated activities in your region — perfect for a first meeting or an inspiring solo outing.',
  },
  {
    emoji: '💬',
    title: 'Ask in Plain Language',
    desc: 'Just type what you\'re looking for in plain words. "Find someone who loves sailing near Haifa" — and we\'ll handle the rest.',
  },
];

export function HomePage() {
  const { isLoggedIn, userId } = useCurrentUser();

  if (isLoggedIn) {
    return (
      <div className="page-container">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.9rem', fontWeight: 800, marginBottom: '0.5rem' }}>
            Welcome back! 👋
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
            Your profile is active. Ready to meet someone special?
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
            User ID: {userId}
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          <Link to="/matches" style={{ textDecoration: 'none' }}>
            <div
              className="card card-hover"
              style={{
                background: 'var(--primary)',
                color: '#ffffff',
                textAlign: 'center',
                padding: '2rem 1.5rem',
              }}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>❤️</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.4rem' }}>
                Find Matches
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem' }}>
                Let AI find your best connections
              </p>
            </div>
          </Link>

          <Link to="/activities" style={{ textDecoration: 'none' }}>
            <div
              className="card card-hover"
              style={{
                background: '#fff8f3',
                border: '2px solid var(--accent)',
                textAlign: 'center',
                padding: '2rem 1.5rem',
              }}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🏃</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.4rem' }}>
                Activities
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Discover things to do near you
              </p>
            </div>
          </Link>

          <Link to="/search" style={{ textDecoration: 'none' }}>
            <div
              className="card card-hover"
              style={{
                textAlign: 'center',
                padding: '2rem 1.5rem',
              }}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🔍</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.4rem' }}>
                Smart Search
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Search in plain language
              </p>
            </div>
          </Link>
        </div>

        <div className="info-block">
          <p style={{ fontSize: '0.95rem' }}>
            💡 <strong>Tip:</strong> The more complete your profile, the better your AI matches will be.{' '}
            <Link to="/profile/edit" style={{ color: 'var(--accent)', fontWeight: 600 }}>
              Update your profile →
            </Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <div
        style={{
          background: 'var(--primary)',
          color: '#ffffff',
          padding: '4rem 1.5rem 3rem',
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            fontSize: 'clamp(1.8rem, 5vw, 2.8rem)',
            fontWeight: 800,
            color: '#ffffff',
            marginBottom: '1rem',
            lineHeight: 1.2,
          }}
        >
          Find Meaningful Connections
          <br />
          <span style={{ color: 'var(--accent)' }}>After 50</span>
        </h1>
        <p
          style={{
            fontSize: '1.1rem',
            color: 'rgba(255,255,255,0.8)',
            maxWidth: '480px',
            margin: '0 auto 2rem',
            lineHeight: 1.7,
          }}
        >
          AI-powered matchmaking designed for life's richest chapter.
          Meet people who share your values, stories, and passions.
        </p>
        <Link to="/profile/new">
          <Button variant="primary" size="lg" style={{ background: 'var(--accent)', borderColor: 'var(--accent)', color: 'var(--primary)', fontSize: '1.1rem' }}>
            Get Started →
          </Button>
        </Link>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginTop: '1rem' }}>
          Free to join · No subscription required
        </p>
      </div>

      {/* Features */}
      <div className="page-container" style={{ paddingTop: '2.5rem' }}>
        <h2 style={{ textAlign: 'center', fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          Why AgeLink AI?
        </h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2rem' }}>
          Built specifically for adults 50+ in Israel
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.25rem' }}>
          {FEATURES.map(f => (
            <div key={f.title} className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{f.emoji}</div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>{f.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link to="/profile/new">
            <Button variant="primary" size="lg">
              Create Your Profile
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
