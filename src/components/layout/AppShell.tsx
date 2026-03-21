import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { clearAuth } from '../../utils/storage';
import { useGilioUser } from '../../hooks/useGilioUser';

export function AppShell() {
  const navigate = useNavigate();
  const { isLoggedIn, isCreator, isAdmin } = useGilioUser();

  function signOut() {
    clearAuth();
    navigate('/login', { replace: true });
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <header className="app-header">
        <NavLink to="/" style={{ textDecoration: 'none' }}>
          <span className="app-logo">Gilio</span>
        </NavLink>
        {isLoggedIn ? (
          <button
            onClick={signOut}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '0.8rem', padding: '0.25rem 0.5rem' }}
          >
            Sign out
          </button>
        ) : (
          <NavLink to="/login" style={{ fontSize: '0.85rem', color: 'var(--primary)', textDecoration: 'none', fontWeight: 600 }}>
            Sign in
          </NavLink>
        )}
      </header>

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      <nav className="bottom-nav">
        <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          <span className="nav-emoji">🗓</span>
          <span>Browse</span>
        </NavLink>

        {isLoggedIn && !isCreator && (
          <NavLink to="/apply-creator" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <span className="nav-emoji">✍️</span>
            <span>Become Creator</span>
          </NavLink>
        )}

        {isCreator && (
          <NavLink to="/my-events" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <span className="nav-emoji">📋</span>
            <span>My Events</span>
          </NavLink>
        )}

        {isAdmin && (
          <NavLink to="/admin" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <span className="nav-emoji">⚙️</span>
            <span>Admin</span>
          </NavLink>
        )}

        {!isLoggedIn && (
          <NavLink to="/login" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <span className="nav-emoji">👤</span>
            <span>Sign in</span>
          </NavLink>
        )}
      </nav>
    </div>
  );
}
