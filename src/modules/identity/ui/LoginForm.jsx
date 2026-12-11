// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/modules/identity/ui/LoginForm.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../shared/auth/useAuth.js';
import { getErrorMessage } from '../../../shared/utils/errors.js';

export default function LoginForm({ onSuccess }) {
  const { login } = useAuth(); const navigate = useNavigate(); const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState(''); const [submitting, setSubmitting] = useState(false);
  async function submit(event) { event.preventDefault(); setError(''); setSubmitting(true); try { await login(email.trim(), password); if (onSuccess) onSuccess(); else navigate('/', { replace: true }); } catch (e) { setError(e.response?.status === 401 ? 'Adresse email ou mot de passe incorrect.' : getErrorMessage(e, 'Connexion impossible.')); } finally { setSubmitting(false); } }
  return <section className="login-card"><h2>Connexion</h2><p>Connectez-vous à votre espace de travail.</p>{error && <p className="error-banner" role="alert">{error}</p>}<form onSubmit={submit}><label>Adresse email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" required /></label><label>Mot de passe<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required /></label><button disabled={submitting}>{submitting ? 'Connexion…' : 'Se connecter'} <span aria-hidden="true">→</span></button></form></section>;
}
