import { useCallback, useEffect, useState } from 'react';
import DirectoryPage from '../../../shared/components/DirectoryPage.jsx';
import { getErrorMessage } from '../../../shared/utils/errors.js';
import { chauffeurService } from '../application/chauffeurService.js';
import { formatLocalDate } from '../domain/chauffeur.js';
import Pagination from '../../../shared/components/Pagination.jsx';

export default function ChauffeurListPage() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    chauffeurService.list(page, 20)
      .then((result) => { setItems(result.content); setTotalPages(result.totalPages); })
      .catch((e) => setError(getErrorMessage(e)))
      .finally(() => setLoading(false));
  }, [page]);

  const remove = useCallback(async (driver) => {
    if (!window.confirm(`Supprimer ${driver.prenom} ${driver.nom} ?`)) return;
    try {
      await chauffeurService.remove(driver.id);
      setItems((rows) => rows.filter((row) => row.id !== driver.id));
    } catch (e) { setError(getErrorMessage(e)); }
  }, []);
  const searchFields = useCallback((driver) => [driver.prenom, driver.nom, driver.cin, driver.email, driver.telephone, driver.numeroPermis, driver.categoriePermis].filter(Boolean), []);

  return (
    <>
  <DirectoryPage
    eyebrow="ÉQUIPE" title="Gestion des chauffeurs"
    description="Gérez les profils, les permis et la disponibilité de votre équipe."
    entityLabel="chauffeur" addTo="/chauffeurs/new" addLabel="＋ Nouveau chauffeur"
    rows={items} loading={loading} error={error} onDelete={remove}
    editTo={(driver) => `/chauffeurs/${driver.id}/edit`} searchFields={searchFields}
    columns={[
      { key: 'name', label: 'Nom complet', render: (driver) => `${driver.prenom} ${driver.nom}`.trim() || '—' },
      { key: 'email', label: 'E-mail', render: (driver) => driver.email || '—' },
      { key: 'permit', label: 'Permis', render: (driver) => [driver.numeroPermis, driver.categoriePermis].filter(Boolean).join(' · ') || '—' },
      { key: 'validity', label: 'Validité', render: (driver) => formatLocalDate(driver.datePermis) || '—' },
      { key: 'availability', label: 'Disponibilité', render: (driver) => <span className={`status-pill ${driver.disponible ? '' : 'muted'}`}>{driver.disponible ? 'Disponible' : 'Indisponible'}</span> },
    ]}
    filters={{ label: 'Filtrer par disponibilité', options: [{ value: 'all', label: 'Tous les chauffeurs' }, { value: 'true', label: 'Disponibles' }, { value: 'false', label: 'Indisponibles' }], matches: (driver, value) => String(Boolean(driver.disponible)) === value }}
    emptyTitle="Aucun chauffeur" emptyDescription="Ajoutez un chauffeur pour le voir apparaître ici."
  />
  <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </>
  );
}
