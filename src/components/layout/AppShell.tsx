import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { clearAuth } from '../../utils/storage';

const NAV_ITEMS = [
  { to: '/activities', emoji: '🏃', label: 'Activities' },
  { to: '/matches',    emoji: '❤️', label: 'Matches' },
  { to: '/search',     emoji: '🔍', label: 'Search' },
  { to: '/profile/edit', emoji: '👤', label: 'Profile' },
];

export function AppShell() {
  const navigate = useNavigate();

  function signOut() {
    clearAuth();
    navigate('/login', { replace: true });
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <header className="app-header">
        <NavLink to="/" style={{ textDecoration: 'none' }}>
          <span className="app-logo">
            AgeLink <span>AI</span>
          </span>
        </NavLink>
        <button
          onClick={signOut}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--text-muted)', fontSize: '0.8rem', padding: '0.25rem 0.5rem',
          }}
        >
          Sign out
        </button>
      </header>

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      <nav className="bottom-nav">
        {NAV_ITEMS.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            <span className="nav-emoji">{item.emoji}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
