// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/modules/identity/ui/AccountPage.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../shared/auth/useAuth.js';
import { getErrorMessage } from '../../../shared/utils/errors.js';

export default function AccountPage() {
  const { user, logout, logoutAll } = useAuth(); 
  const navigate = useNavigate(); 
  const [error, setError] = useState('');

  async function signOut(action) { 
    setError(''); 
    try { 
      await action(); 
      navigate('/login', { replace: true }); 
    } catch (e) { 
      setError(getErrorMessage(e)); 
    } }

  return <section className="page narrow">
    <p className="eyebrow">IDENTITÉ</p>
    <h1>Mon compte</h1>
    <div className="profile-card">
      <div className="avatar">
        {user?.prenom?.[0]}{user?.nom?.[0]}
      </div>
      <h2>{user?.prenom} {user?.nom}</h2>
      <p>{user?.email}</p>
      <dl className="profile-details">
        <dt>Téléphone</dt>
        <dd>{user?.telephone || '—'}</dd>
        <dt>Rôle</dt>
        <dd>
          <span className="status-pill">{user?.role}</span>
        </dd>
      </dl>
    </div>
    {error && <p className="error-banner" role="alert">{error}</p>}
    <div className="button-row">
      <button className="secondary" onClick={() => signOut(logout)}>Déconnexion</button>
      <button className="danger" onClick={() => signOut(logoutAll)}>Déconnecter tous les appareils</button>
    </div>
  </section>;
}
