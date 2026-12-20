import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from '../../../shared/components/Badge.jsx';
import Pagination from '../../../shared/components/Pagination.jsx';
import { getErrorMessage } from '../../../shared/utils/errors.js';
import { missionService } from '../application/missionService.js';

const variants = { PLANIFIEE: 'neutral', EN_COURS: 'info', TERMINEE: 'success', ANNULEE: 'danger' };

export default function MissionListPage() {
  const [page, setPage] = useState(0);
  const [result, setResult] = useState({ content: [], totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statut, setStatut] = useState('');

  useEffect(() => {
    missionService.lister(page, 20, statut ? { statut } : {})
      .then(setResult)
      .catch((e) => setError(getErrorMessage(e)))
      .finally(() => setLoading(false));
  }, [page, statut]);

  return (
    <section className="page">
      <div className="directory-heading">
        <div><p className="eyebrow">OPÉRATIONS</p><h1>Gestion des missions</h1><p className="lead">Planifiez et suivez les affectations.</p></div>
        <Link className="button directory-add" to="/missions/new">＋ Nouvelle mission</Link>
      </div>
      {error && <p className="error-banner" role="alert">{error}</p>}
      <section className="directory-card">
        <div className="directory-toolbar">
          <select className="directory-filter" value={statut} onChange={(event) => { setStatut(event.target.value); setPage(0); }}>
            <option value="">Tous les statuts</option>
            <option value="PLANIFIEE">Planifiée</option><option value="EN_COURS">En cours</option><option value="TERMINEE">Terminée</option><option value="ANNULEE">Annulée</option>
          </select>
        </div>
        <div className="directory-table-scroll">
          <table className="directory-table"><thead><tr><th>Véhicule</th><th>Chauffeur</th><th>Début</th><th>Fin</th><th>Statut</th><th>Actions</th></tr></thead>
            <tbody>{loading ? <tr><td className="directory-empty" colSpan="6">Chargement…</td></tr> :
              result.content.length === 0 ? <tr><td className="directory-empty" colSpan="6">Aucune mission</td></tr> :
                result.content.map((mission) => <tr key={mission.id}><td>{mission.vehicule?.immatriculation || mission.vehiculeId}</td><td>{mission.chauffeur?.nom || mission.chauffeurId}</td><td>{mission.dateDebut}</td><td>{mission.dateFin}</td><td><Badge variant={variants[mission.statut]}>{mission.statut}</Badge></td><td><Link to={`/missions/${mission.id}/edit`}>Modifier</Link></td></tr>)}</tbody>
          </table>
        </div>
      </section>
      <Pagination page={page} totalPages={result.totalPages} onPageChange={setPage} />
    </section>
  );
}
