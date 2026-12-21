import { createBrowserRouter, Navigate, Link } from 'react-router-dom';
import AccountPage from './modules/identity/ui/AccountPage.jsx';
import LoginPage from './modules/identity/ui/LoginPage.jsx';
import ChauffeurFormPage from './modules/chauffeur/ui/ChauffeurFormPage.jsx';
import ChauffeurListPage from './modules/chauffeur/ui/ChauffeurListPage.jsx';
import VehiculeFormPage from './modules/vehicule/ui/VehiculeFormPage.jsx';
import VehiculeListPage from './modules/vehicule/ui/VehiculeListPage.jsx';
import PersonnelListPage from './modules/identity/ui/PersonnelListPage.jsx';
import PersonnelFormPage from './modules/identity/ui/PersonnelFormPage.jsx';
import VehiculeDetailPage from './modules/vehicule/ui/VehiculeDetailPage.jsx';
import MissionListPage from './modules/mission/ui/MissionListPage.jsx';
import MissionFormPage from './modules/mission/ui/MissionFormPage.jsx';
import NotificationsPage from './modules/notification/ui/NotificationsPage.jsx';
import AlertesPanel from './modules/notification/ui/AlertesPanel.jsx';

import Layout from './shared/components/Layout.jsx';
import ProtectedRoute from './shared/components/ProtectedRoute.jsx';
import RequireRole from './shared/components/RequireRole.jsx';
import { useAuth } from './shared/auth/useAuth.js';

function Home() {
  const { user } = useAuth();
  const role = user?.role;

  return (
    <section className="page">
      <p className="eyebrow">ESPACE DE TRAVAIL</p>
      <h1>Vue d’ensemble</h1>
      <p className="lead">Bienvenue dans votre espace de gestion des missions.</p>

      <AlertesPanel limit={5} title={role === 'CHAUFFEUR' ? 'Mon permis' : 'Alertes et échéances'} />

      {role === 'CHAUFFEUR' && (
        <p>Consultez vos missions assignées.</p>
      )}

      {role === 'CHEF_DE_PARC' && (
        <div className="feature-grid">
          <Link className="feature-card" to="/vehicules">
            <span className="feature-icon">▤</span>
            <h2>Véhicules</h2>
            <p>Consulter le parc de véhicules.</p>
            <span className="card-link">Accéder au parc →</span>
          </Link>
        </div>
      )}

      {role === 'DIRECTEUR' && (
        <div className="feature-grid">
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
          <Link className="feature-card" to="/personnel">
            <span className="feature-icon">♙</span>
            <h2>Personnel</h2>
            <p>Consulter et gérer les comptes de l’équipe logistique.</p>
            <span className="card-link">Accéder au personnel →</span>
          </Link>
        </div>
      )}

      {role === 'DIRECTEUR_LOGISTIQUE' && (
        <div className="feature-grid">
          <Link className="feature-card" to="/personnel">
            <span className="feature-icon">♙</span>
            <h2>Personnel</h2>
            <p>Consulter les comptes des responsables et de l’équipe.</p>
            <span className="card-link">Accéder au personnel →</span>
          </Link>
        </div>
      )}
    </section>
  );
}

function NotFound() {
  const { isAuthenticated } = useAuth();
  return <Navigate to={isAuthenticated ? '/' : '/login'} replace />;
}

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { element: <Layout />, children: [
    { element: <ProtectedRoute />, children: [
      { path: '/', element: <Home /> },
      { path: '/account', element: <AccountPage /> },

      { element: <RequireRole role={['DIRECTEUR', 'CHEF_DE_PARC']} />, children: [
        { path: '/vehicules', element: <VehiculeListPage /> },
        { path: '/vehicules/new', element: <VehiculeFormPage /> },
        { path: '/vehicules/:id/edit', element: <VehiculeFormPage /> },
        { path: '/vehicules/:id', element: <VehiculeDetailPage /> },
      ] },

      { element: <RequireRole role={['DIRECTEUR', 'DIRECTEUR_LOGISTIQUE', 'CHEF_DE_PARC']} />, children: [
        { path: '/chauffeurs', element: <ChauffeurListPage /> },
      ] },

      { element: <RequireRole role="DIRECTEUR" />, children: [
        { path: '/chauffeurs/new', element: <ChauffeurFormPage /> },
        { path: '/chauffeurs/:id/edit', element: <ChauffeurFormPage /> },
        { path: '/personnel/new', element: <PersonnelFormPage /> },
        { path: '/personnel/:id/edit', element: <PersonnelFormPage /> },
      ] },

      { element: <RequireRole role={['DIRECTEUR', 'DIRECTEUR_LOGISTIQUE', 'CHEF_DE_PARC']} />, children: [
        { path: '/missions', element: <MissionListPage /> },
      ] },

      { element: <RequireRole role={['DIRECTEUR', 'DIRECTEUR_LOGISTIQUE']} />, children: [
        { path: '/missions/new', element: <MissionFormPage /> },
        { path: '/missions/:id/edit', element: <MissionFormPage /> },
      ] },

      { path: '/notifications', element: <NotificationsPage /> },

      { element: <RequireRole role={['DIRECTEUR', 'DIRECTEUR_LOGISTIQUE']} />, children: [
        { path: '/personnel', element: <PersonnelListPage /> },
      ] },
    ] },
  ] },
  { path: '*', element: <NotFound /> },
]);
