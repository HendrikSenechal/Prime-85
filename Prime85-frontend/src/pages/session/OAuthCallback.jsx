import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { JWT_TOKEN_KEY } from '../../contexts/Auth.context';

export default function OAuthCallback() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');

    if (token) {
      localStorage.setItem(JWT_TOKEN_KEY, token);
      // Force a full reload OR navigate; full reload guarantees context picks up the new token
      window.location.replace('/dashboard');
    } else {
      navigate('/login?error=oauth');
    }
  }, [location, navigate]);

  return <p>Signing you in with Google…</p>;
}
