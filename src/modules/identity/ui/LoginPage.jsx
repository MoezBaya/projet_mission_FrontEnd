import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../../shared/auth/useAuth.js';
import { getErrorMessage } from '../../../shared/utils/errors.js';
import LoginForm from './LoginForm.jsx';

export default function LoginPage() {
  const { user, loading: checkingSession, login } = useAuth();
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email.trim(), motDePasse);
    } catch (cause) {
      setError(cause?.response?.status === 401
        ? 'Adresse e-mail ou mot de passe incorrect.'
        : getErrorMessage(cause, 'Connexion impossible.'));
    } finally {
      setSubmitting(false);
    }
  }

  if (checkingSession) return <div className="center-state">Vérification de votre session…</div>;
  if (user) return <Navigate to="/" replace />;

  return <div className="login-wrap">
    <div className="login-intro">
      <span className="login-brand-mark">M</span>
      <p className="eyebrow">ESPACE PROFESSIONNEL</p>
      <h1>Pilotez vos missions en toute simplicité.</h1>
      <p>Retrouvez vos véhicules, chauffeurs et opérations depuis un espace unique.</p>
    </div>
    <section className="login-card">
      <h2>Connexion</h2>
      <p>Connectez-vous à votre espace de travail.</p>
      <LoginForm
        email={email}
        motDePasse={motDePasse}
        error={error}
        loading={submitting}
        onEmailChange={setEmail}
        onPasswordChange={setMotDePasse}
        onSubmit={submit}
      />
    </section>
  </div>;
}
