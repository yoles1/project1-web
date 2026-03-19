import { NavLink, Outlet } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/activities', emoji: '🏃', label: 'Activities' },
  { to: '/matches',    emoji: '❤️', label: 'Matches' },
  { to: '/search',     emoji: '🔍', label: 'Search' },
  { to: '/profile/edit', emoji: '👤', label: 'Profile' },
];

export function AppShell() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <header className="app-header">
        <NavLink to="/" style={{ textDecoration: 'none' }}>
          <span className="app-logo">
            AgeLink <span>AI</span>
          </span>
        </NavLink>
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
