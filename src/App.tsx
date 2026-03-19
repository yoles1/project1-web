import { Routes, Route, Navigate } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { HomePage } from './pages/HomePage';
import { ProfileCreatePage } from './pages/ProfileCreatePage';
import { ProfileEditPage } from './pages/ProfileEditPage';
import { MatchesPage } from './pages/MatchesPage';
import { MatchDetailPage } from './pages/MatchDetailPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { SearchPage } from './pages/SearchPage';
import { getUserId } from './utils/storage';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const userId = getUserId();
  if (!userId) {
    return <Navigate to="/profile/new" replace />;
  }
  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/profile/new" element={<ProfileCreatePage />} />
        <Route
          path="/profile/edit"
          element={
            <ProtectedRoute>
              <ProfileEditPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/matches"
          element={
            <ProtectedRoute>
              <MatchesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/matches/:matchId"
          element={
            <ProtectedRoute>
              <MatchDetailPage />
            </ProtectedRoute>
          }
        />
        <Route path="/activities" element={<ActivitiesPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
