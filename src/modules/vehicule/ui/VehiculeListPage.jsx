// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/modules/vehicule/ui/VehiculeListPage.jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { vehiculeService } from '../application/vehiculeService.js';
import { useAuth } from '../../../shared/auth/useAuth.js';
import { getErrorMessage } from '../../../shared/utils/errors.js';

export default function VehiculeListPage() {
  const [items, setItems] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState(''); const { user } = useAuth();
  const canManage = ['DIRECTEUR', 'CHEF_DE_PARC'].includes(user?.role);
  useEffect(() => { vehiculeService.list().then(setItems).catch((e) => setError(getErrorMessage(e))).finally(() => setLoading(false)); }, []);
  async function remove(id) { if (!window.confirm('Supprimer ce véhicule ?')) return; try { await vehiculeService.remove(id); setItems((rows) => rows.filter((row) => row.id !== id)); } catch (e) { setError(getErrorMessage(e)); } }
  return <section className="page"><div className="page-heading"><div><p className="eyebrow">PARC AUTOMOBILE</p><h1>Véhicules</h1><p className="lead">Consultez les véhicules enregistrés dans votre parc.</p></div>{canManage && <Link className="button" to="/vehicules/new">＋ Ajouter un véhicule</Link>}</div>
    {error && <p className="error-banner" role="alert">{error}</p>}{loading ? <p>Chargement des véhicules…</p> : items.length === 0 ? <div className="empty-state"><span>▤</span><h2>Aucun véhicule</h2><p>Les véhicules apparaîtront ici une fois enregistrés.</p></div> : <div className="table-wrap"><table><thead><tr><th>Immatriculation</th><th>Véhicule</th><th>Capacité</th><th>Kilométrage</th><th>Statut</th>{canManage && <th>Actions</th>}</tr></thead><tbody>{items.map((v) => <tr key={v.id}><td className="strong">{v.immatriculation}</td><td>{v.marque} {v.modele}</td><td>{v.capacite} places</td><td>{Number(v.kilometrage).toLocaleString('fr-FR')} km</td><td><span className="status-pill">{v.statut || (v.disponible ? 'DISPONIBLE' : 'INDISPONIBLE')}</span></td>{canManage && <td className="actions"><Link to={`/vehicules/${v.id}/edit`}>Modifier</Link><button className="text-button danger-text" onClick={() => remove(v.id)}>Supprimer</button></td>}</tr>)}</tbody></table></div>}</section>;
}
