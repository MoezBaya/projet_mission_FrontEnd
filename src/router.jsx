// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/router.jsx
import { createBrowserRouter, Navigate, Link } from 'react-router-dom';
import AccountPage from './modules/identity/ui/AccountPage.jsx';
import LoginPage from './modules/identity/ui/LoginPage.jsx';
import ChauffeurFormPage from './modules/chauffeur/ui/ChauffeurFormPage.jsx';
import ChauffeurListPage from './modules/chauffeur/ui/ChauffeurListPage.jsx';
import VehiculeFormPage from './modules/vehicule/ui/VehiculeFormPage.jsx';
import VehiculeListPage from './modules/vehicule/ui/VehiculeListPage.jsx';
import Layout from './shared/components/Layout.jsx';
import ProtectedRoute from './shared/components/ProtectedRoute.jsx';
import RequireRole from './shared/components/RequireRole.jsx';
import { useAuth } from './shared/auth/useAuth.js';

function Home() { 
  const { user } = useAuth();
   return <section className="page">
    <p className="eyebrow">ESPACE DE TRAVAIL</p>
    <h1>Vue d’ensemble</h1>
    <p className="lead">Bienvenue dans votre espace de gestion des missions.</p>
    {
    user?.role === 'DIRECTEUR' && <div className="feature-grid">
      <Link className="feature-card" to="/vehicules">
      <span className="feature-icon">▤</span>
      <h2>Véhicules</h2>
      <p>Consulter et gérer le parc de véhicules.</p>
      <span className="card-link">Accéder au parc →</span>
      </Link>
      <Link className="feature-card" to="/chauffeurs">
      <span className="feature-icon">◎</span>
      <h2>Chauffeurs</h2>
      <p>Gérer les chauffeurs et leurs permis.</p>
      <span className="card-link">Accéder aux chauffeurs →</span>
      </Link>
    </div>
  }
  </section>;
}

export const router = createBrowserRouter([
  { element: <Layout />, children: [
  { path: '/login', element: <LoginPage /> },
  { element: <ProtectedRoute />, children: [
    { path: '/', element: <Home /> }, { path: '/account', element: <AccountPage /> },
    { element: <RequireRole role="DIRECTEUR" />, children: [
      { path: '/vehicules', element: <VehiculeListPage /> }, 
      { path: '/vehicules/new', element: <VehiculeFormPage /> }, 
      { path: '/vehicules/:id/edit', element: <VehiculeFormPage /> },
    ] },
    { element: <RequireRole role="DIRECTEUR" />, children: [
      { path: '/chauffeurs', element: <ChauffeurListPage /> }, 
      { path: '/chauffeurs/new', element: <ChauffeurFormPage /> }, 
      { path: '/chauffeurs/:id/edit', element: <ChauffeurFormPage /> },
    ] },
  ] }, 
  { path: '*', element: <Navigate to="/" replace /> },
]}]);
