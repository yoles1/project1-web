import { GoogleLogin } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';
import { setAuth } from '../utils/storage';
import { getMe } from '../api/client';

export function LoginPage() {
  const navigate = useNavigate();

  async function handleSuccess(credentialResponse: { credential?: string }) {
    const token = credentialResponse.credential;
    if (!token) return;
    setAuth(token);
    try {
      const user = await getMe();
      if (!user.age) {
        navigate('/setup', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    } catch {
      navigate('/setup', { replace: true });
    }
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      gap: '2rem', padding: '2rem', background: 'var(--bg)',
    }}>
      <div style={{ textAlign: 'center', maxWidth: '400px' }}>
        <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🎉</div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text)' }}>
          Gilio
        </h1>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '2rem' }}>
          Discover events near you. Meet new people.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <GoogleLogin
            onSuccess={handleSuccess}
            onError={() => console.error('Google sign-in failed')}
            size="large"
            text="signin_with"
            shape="rectangular"
          />
        </div>
      </div>
    </div>
  );
}
