// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/modules/chauffeur/ui/ChauffeurTable.jsx
import { Link } from 'react-router-dom';
import { formatLocalDate } from '../domain/chauffeur.js';

export default function ChauffeurTable({ items, onDelete }) {
  return <div className="table-wrap"><table><thead><tr><th>Chauffeur</th><th>CIN</th><th>Email</th><th>Téléphone</th><th>Permis</th><th>Date du permis</th><th>Disponibilité</th><th>Actions</th></tr></thead><tbody>{items.map((driver) => <tr key={driver.id}><td className="strong">{driver.prenom} {driver.nom}</td><td>{driver.cin}</td><td>{driver.email}</td><td>{driver.telephone}</td><td>{driver.numeroPermis} · {driver.categoriePermis}</td><td>{formatLocalDate(driver.datePermis) ?? '—'}</td><td><span className={`status-pill ${driver.disponible ? '' : 'muted'}`}>{driver.disponible ? 'Disponible' : 'Indisponible'}</span></td><td className="actions"><Link to={`/chauffeurs/${driver.id}/edit`}>Modifier</Link><button className="text-button danger-text" onClick={() => onDelete(driver.id)}>Supprimer</button></td></tr>)}</tbody></table></div>;
}
