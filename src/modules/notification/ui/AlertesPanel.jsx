import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CalendarClock, ChevronRight, CircleCheck, FileWarning, ShieldAlert, Wrench } from 'lucide-react';
import { alerteApi } from '../infrastructure/alerteApi.js';
import { GRAVITES, dateFr } from '../../vehicule/domain/papiers.js';

const ICONES = {
  DOCUMENT_VEHICULE: ShieldAlert,
  DOCUMENT_MANQUANT: FileWarning,
  PERMIS: CalendarClock,
  ENTRETIEN: Wrench,
};

function lien(alerte) {
  if (alerte.vehiculeId != null) return `/vehicules/${alerte.vehiculeId}`;
  if (alerte.chauffeurId != null) return '/chauffeurs';
  return null;
}

/**
 * Alertes d'échéance en direct : papiers expirés ou proches de l'expiration
 * (J-30, J-15, J-7), papiers obligatoires manquants, permis et entretiens.
 * Avec `vehiculeId`, seules les alertes de ce véhicule sont affichées.
 */
export default function AlertesPanel({ vehiculeId = null, limit = 5, title = 'Alertes et échéances' }) {
  const [alertes, setAlertes] = useState(null);
  const [error, setError] = useState(false);
  const [tout, setTout] = useState(false);

  useEffect(() => {
    let active = true;
    alerteApi.lister()
      .then((items) => active && setAlertes(items))
      .catch(() => active && setError(true));
    return () => { active = false; };
  }, []);

  const visibles = useMemo(
    () => (alertes ?? []).filter((a) => vehiculeId == null || String(a.vehiculeId) === String(vehiculeId)),
    [alertes, vehiculeId],
  );
  const compte = (gravite) => visibles.filter((a) => a.gravite === gravite).length;
  const affichees = tout ? visibles : visibles.slice(0, limit);

  if (error) return null;
  return (
    <section className="alertes-panel" aria-label={title}>
      <header className="alertes-head">
        <div>
          <span className="vehicle-section-label">Surveillance</span>
          <h2>{title}</h2>
        </div>
        {visibles.length > 0 && (
          <div className="alertes-compteurs">
            {['CRITIQUE', 'URGENT', 'ATTENTION', 'INFO'].map((g) => compte(g) > 0 && (
              <span key={g} className={`alerte-compteur alerte-compteur--${GRAVITES[g].tone}`} title={GRAVITES[g].label}>{compte(g)}</span>
            ))}
          </div>
        )}
      </header>

      {alertes === null && <div className="loading-skeleton alertes-skeleton" />}

      {alertes !== null && visibles.length === 0 && (
        <p className="alertes-ok"><CircleCheck size={18} /> Tout est en règle : aucune échéance à surveiller.</p>
      )}

      <ul className="alertes-liste">
        {affichees.map((a) => {
          const Icone = ICONES[a.categorie] ?? AlertTriangle;
          const cible = lien(a);
          const corps = (
            <>
              <span className="alerte-icone"><Icone size={18} /></span>
              <span className="alerte-texte">
                <strong>{a.titre}</strong>
                <small>{a.vehiculeId != null && a.immatriculation ? `${a.immatriculation} · ` : ''}{a.echeance ? `Échéance : ${dateFr(a.echeance)}` : a.message}</small>
              </span>
              <span className="alerte-gravite">{GRAVITES[a.gravite]?.label}</span>
              {cible && <ChevronRight size={16} className="alerte-fleche" />}
            </>
          );
          return (
            <li key={a.cle} className={`alerte alerte--${GRAVITES[a.gravite]?.tone ?? 'info'}`}>
              {cible && vehiculeId == null ? <Link to={cible}>{corps}</Link> : <div>{corps}</div>}
            </li>
          );
        })}
      </ul>

      {visibles.length > limit && (
        <button type="button" className="secondary alertes-plus" onClick={() => setTout((v) => !v)}>
          {tout ? 'Réduire' : `Voir les ${visibles.length} alertes`}
        </button>
      )}
    </section>
  );
}
