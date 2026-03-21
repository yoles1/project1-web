import { Routes, Route, Navigate } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { LoginPage } from './pages/LoginPage';
import { UserSetupPage } from './pages/UserSetupPage';
import { BrowsePage } from './pages/BrowsePage';
import { EventDetailPage } from './pages/EventDetailPage';
import { CreateEventPage } from './pages/CreateEventPage';
import { MyEventsPage } from './pages/MyEventsPage';
import { EventApplicantsPage } from './pages/EventApplicantsPage';
import { ApplyCreatorPage } from './pages/ApplyCreatorPage';
import { AdminPage } from './pages/AdminPage';
import { isTokenValid } from './utils/storage';
import { useGilioUser } from './hooks/useGilioUser';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  if (!isTokenValid()) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

function AdminRoute({ children }: { children: React.ReactNode }) {
  if (!isTokenValid()) return <Navigate to="/login" replace />;
  const { isAdmin, isLoading } = useGilioUser();
  if (isLoading) return null;
  if (!isAdmin) return <Navigate to="/" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/setup" element={<UserSetupPage />} />
      <Route element={<AppShell />}>
        <Route path="/" element={<ProtectedRoute><BrowsePage /></ProtectedRoute>} />
        <Route path="/events/:eventId" element={<ProtectedRoute><EventDetailPage /></ProtectedRoute>} />
        <Route path="/events/create" element={<AdminRoute><CreateEventPage /></AdminRoute>} />
        <Route path="/my-events" element={<AdminRoute><MyEventsPage /></AdminRoute>} />
        <Route path="/events/:eventId/applicants" element={<AdminRoute><EventApplicantsPage /></AdminRoute>} />
        <Route path="/apply-creator" element={<ProtectedRoute><ApplyCreatorPage /></ProtectedRoute>} />
        <Route path="/admin" element={<AdminRoute><AdminPage /></AdminRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
