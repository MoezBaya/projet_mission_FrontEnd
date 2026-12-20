import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../../../shared/auth/useAuth.js';
import DirectoryPage from '../../../shared/components/DirectoryPage.jsx';
import { getErrorMessage } from '../../../shared/utils/errors.js';
import { personnelService } from '../application/personnelService.js';

const roles = [
  { value: 'CHEF_DE_PARC', label: 'Chef de parc' },
  { value: 'DIRECTEUR_LOGISTIQUE', label: 'Directeur logistique' },
  { value: 'DIRECTEUR', label: 'Directeur' },
];
const displayRole = (role) => roles.find((item) => item.value === role)?.label || role || '—';

export default function PersonnelListPage() {
  const { user } = useAuth();
  const canManage = user?.role === 'DIRECTEUR';
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    personnelService.list().then(setItems).catch((e) => setError(getErrorMessage(e))).finally(() => setLoading(false));
  }, []);

  const remove = useCallback(async (person) => {
    if (!window.confirm(`Supprimer ${person.prenom} ${person.nom} ?`)) return;
    try {
      await personnelService.remove(person.id);
      setItems((rows) => rows.filter((row) => row.id !== person.id));
    } catch (e) { setError(getErrorMessage(e)); }
  }, []);
  const searchFields = useCallback((person) => [person.prenom, person.nom, person.email, person.telephone, person.cin, displayRole(person.role)].filter(Boolean), []);

  return <DirectoryPage
    eyebrow="ÉQUIPE" title="Gestion du personnel"
    description="Gérez les comptes des responsables et de l’équipe logistique."
    entityLabel="membre" addTo="/personnel/new" addLabel="＋ Nouveau membre"
    rows={items} loading={loading} error={error} canManage={canManage} onDelete={remove}
    editTo={(person) => `/personnel/${person.id}/edit`} searchFields={searchFields}
    columns={[
      { key: 'name', label: 'Nom complet', render: (person) => `${person.prenom} ${person.nom}`.trim() || '—' },
      { key: 'email', label: 'E-mail', render: (person) => person.email || '—' },
      { key: 'telephone', label: 'Téléphone', render: (person) => person.telephone || '—' },
      { key: 'role', label: 'Rôle', render: (person) => <span className="status-pill">{displayRole(person.role)}</span> },
    ]}
    filters={{ label: 'Filtrer par rôle', options: [{ value: 'all', label: 'Tous les rôles' }, ...roles], matches: (person, role) => person.role === role }}
    emptyTitle="Aucun membre du personnel" emptyDescription="Les comptes de votre équipe apparaîtront ici."
  />;
}
