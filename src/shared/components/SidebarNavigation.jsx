import { NavLink } from 'react-router-dom';

const navigation = [
  { to: '/', label: 'Vue d’ensemble', icon: 'home', roles: ['DIRECTEUR', 'DIRECTEUR_LOGISTIQUE', 'CHEF_DE_PARC', 'CHAUFFEUR'] },
  { to: '/chauffeurs', label: 'Chauffeurs', icon: 'users', roles: ['DIRECTEUR', 'DIRECTEUR_LOGISTIQUE', 'CHEF_DE_PARC'] },
  { to: '/vehicules', label: 'Véhicules', icon: 'vehicle', roles: ['DIRECTEUR', 'CHEF_DE_PARC'] },
  { to: '/missions', label: 'Missions', icon: 'mission', roles: ['DIRECTEUR', 'DIRECTEUR_LOGISTIQUE', 'CHEF_DE_PARC'] },
  { to: '/personnel', label: 'Personnel', icon: 'users', roles: ['DIRECTEUR', 'DIRECTEUR_LOGISTIQUE'] },
  { to: '/notifications', label: 'Notifications', icon: 'bell', roles: ['DIRECTEUR', 'DIRECTEUR_LOGISTIQUE', 'CHEF_DE_PARC', 'CHAUFFEUR'] },
];

function NavigationIcon({ name }) {
  const common = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  if (name === 'home') return <svg {...common}><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="5" rx="1.5" /><rect x="13" y="10" width="8" height="11" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /></svg>;
  if (name === 'vehicle') return <svg {...common}><path d="M4 16V9l2-4h12l2 4v7" /><path d="M4 10h16M7 16h10M6 19v-3m12 3v-3" /><circle cx="7.5" cy="12.5" r=".7" /><circle cx="16.5" cy="12.5" r=".7" /></svg>;
  return <svg {...common}><circle cx="9" cy="8" r="3.5" /><path d="M3 20v-1.5A4.5 4.5 0 0 1 7.5 14h3a4.5 4.5 0 0 1 4.5 4.5V20M16 5.2a3.5 3.5 0 0 1 0 6.6M18 14.3a4.5 4.5 0 0 1 3 4.2V20" /></svg>;
}

export default function SidebarNavigation({ role }) {
  const visibleNavigation = navigation.filter((item) => item.roles.includes(role));
  return <aside className="workspace-sidebar">
    <p className="workspace-sidebar-heading">Espace de travail</p>
    <nav className="workspace-nav" aria-label="Navigation principale">
      {visibleNavigation.map(({ to, label, icon }) => <NavLink key={to} end={to === '/'} to={to} className={({ isActive }) => `workspace-nav-link${isActive ? ' is-active' : ''}`}>
        <NavigationIcon name={icon} /><span>{label}</span>
      </NavLink>)}
    </nav>
  </aside>;
}
