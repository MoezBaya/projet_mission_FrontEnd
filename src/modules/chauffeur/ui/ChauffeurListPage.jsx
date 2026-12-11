// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/modules/chauffeur/ui/ChauffeurListPage.jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { chauffeurService } from '../application/chauffeurService.js';
import ChauffeurTable from './ChauffeurTable.jsx';
import { getErrorMessage } from '../../../shared/utils/errors.js';

export default function ChauffeurListPage() {
  const [items, setItems] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  useEffect(() => { chauffeurService.list().then(setItems).catch((e) => setError(getErrorMessage(e))).finally(() => setLoading(false)); }, []);
  async function remove(id) { if (!window.confirm('Supprimer ce chauffeur ?')) return; try { await chauffeurService.remove(id); setItems((rows) => rows.filter((row) => row.id !== id)); } catch (e) { setError(getErrorMessage(e)); } }
  return <section className="page"><div className="page-heading"><div><p className="eyebrow">ÉQUIPE</p><h1>Chauffeurs</h1><p className="lead">Gérez les profils et les permis de votre équipe.</p></div><Link className="button" to="/chauffeurs/new">＋ Nouveau chauffeur</Link></div>{error && <p role="alert" className="error-banner">{error}</p>}{loading ? <p>Chargement des chauffeurs…</p> : items.length ? <ChauffeurTable items={items} onDelete={remove} /> : <div className="empty-state"><span>◎</span><h2>Aucun chauffeur</h2><p>Ajoutez un chauffeur pour le voir apparaître ici.</p></div>}</section>;
}
