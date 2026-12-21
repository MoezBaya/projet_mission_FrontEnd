import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle, ArrowLeft, CalendarDays, CarFront, ChevronRight,
  CircleCheck, ClipboardList, Edit3, Fuel, Gauge, MapPin,
  Printer, Plus, ShieldCheck, Trash2, Wrench
} from 'lucide-react';
import Badge from '../../../shared/components/Badge.jsx';
import ConfirmDialog from '../../../shared/components/ConfirmDialog.jsx';
import Toast from '../../../shared/components/Toast.jsx';
import FichierPreview from '../../../shared/components/FichierPreview.jsx';
import AlertesPanel from '../../notification/ui/AlertesPanel.jsx';
import { AccidentForm, DocumentForm, EntretienForm } from './VehiculeForms.jsx';
import { getErrorMessage } from '../../../shared/utils/errors.js';
import vehicleImage from '../../../assets/img/SUV.webp';
import { vehiculeService } from '../application/vehiculeService.js';
import { getDocumentStatus, getVehicleStatusLabel, VEHICLE_STATUS_OPTIONS } from '../domain/vehicule.js';
import { DOCUMENT_TYPES, delai, labelOf, money } from '../domain/papiers.js';

const date = (value) => value ? new Date(value).toLocaleDateString('fr-FR') : '—';
const PAPIERS_OBLIGATOIRES = ['CARTE_GRISE', 'ASSURANCE', 'VIGNETTE'];

export default function VehiculeDetailPage() {
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirm, setConfirm] = useState(null);
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let active = true;
    vehiculeService.get(id)
      .then((data) => active && setVehicle(data))
      .catch((e) => active && setError(getErrorMessage(e)))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [id]);

  function notify(message, type = 'success') {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 3500);
  }

  async function mutate(action) {
    setError('');
    try {
      const data = await action();
      setVehicle(data);
      return true;
    } catch (e) {
      const message = getErrorMessage(e);
      setError(message);
      notify(message, 'error');
      return false;
    }
  }

  const submitDocument = async (payload) => {
    const ok = await mutate(() => vehiculeService.ajouterDocument(id, payload));
    if (ok) { setModal(null); notify('Papier ajouté avec succès'); }
    return ok;
  };

  const submitEntretien = async (payload) => {
    const ok = await mutate(() => vehiculeService.ajouterEntretien(id, payload));
    if (ok) { setModal(null); notify('Entretien enregistré avec succès'); }
    return ok;
  };

  const submitAccident = async (payload) => {
    const ok = await mutate(() => vehiculeService.ajouterAccident(id, payload));
    if (ok) { setModal(null); notify('Accident enregistré avec succès'); }
    return ok;
  };

  async function remove(kind, itemId) {
    const succeeded = await mutate(() =>
      kind === 'documents'
        ? vehiculeService.supprimerDocument(id, itemId)
        : kind === 'entretiens'
          ? vehiculeService.supprimerEntretien(id, itemId)
          : vehiculeService.supprimerAccident(id, itemId)
    );
    setConfirm(null);
    if (succeeded) notify('Élément supprimé');
  }

  async function changeStatus(statut) {
    if (await mutate(() => vehiculeService.changerStatut(id, statut))) {
      notify('Statut du véhicule mis à jour');
    }
  }

  const documents = vehicle?.documents || [];
  const entretiens = vehicle?.entretiens || vehicle?.maintenances || [];
  const accidents = vehicle?.accidents || [];

  const timeline = useMemo(() => [
    ...entretiens.map((item, index) => ({
      id: item.id ?? `entretien-${index}`,
      kind: 'entretiens',
      date: item.dateEntretien,
      title: item.libelleType || 'Entretien',
      description: item.description || 'Entretien du véhicule',
      meta: [
        item.kilometrage != null ? `${Number(item.kilometrage).toLocaleString('fr-FR')} km` : null,
        item.garage,
        item.numeroFacture ? `Facture ${item.numeroFacture}` : null,
        item.prochaineEcheance ? `Prochain : ${date(item.prochaineEcheance)}` : null,
      ].filter(Boolean),
      amount: item.montant,
      files: [{ nom: item.facture, label: 'Facture' }],
      raw: item
    })),
    ...accidents.map((item, index) => ({
      id: item.id ?? `accident-${index}`,
      kind: 'accidents',
      date: item.dateAccident,
      title: item.libelleType || 'Accident',
      description: item.description || 'Incident enregistré',
      meta: [
        item.lieu,
        item.assureur,
        item.numeroDossier ? `Dossier ${item.numeroDossier}` : null,
        item.responsable ? 'Responsabilité engagée' : 'Non responsable',
      ].filter(Boolean),
      amount: item.montantDommages,
      files: [{ nom: item.constat, label: 'PV de constat' }, { nom: item.rapport, label: 'Rapport' }],
      raw: item
    }))
  ].sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0)), [entretiens, accidents]);

  const coutEntretiens = entretiens.reduce((total, item) => total + Number(item.montant || 0), 0);
  const dernierEntretien = [...entretiens].sort((a, b) => new Date(b.dateEntretien) - new Date(a.dateEntretien))[0];
  const papiersManquants = PAPIERS_OBLIGATOIRES.filter((type) => !documents.some((d) => d.type === type));

  if (loading) {
    return (
      <section className="vehicle-detail-loading" aria-live="polite">
        <div className="loading-skeleton loading-skeleton--header" />
        <div className="loading-skeleton loading-skeleton--main" />
        <div className="loading-skeleton loading-skeleton--side" />
      </section>
    );
  }

  if (!vehicle) {
    return (
      <section className="vehicle-error-state" role="alert">
        <AlertTriangle size={28} />
        <h1>Impossible d’afficher le véhicule</h1>
        <p>{error || 'Véhicule introuvable'}</p>
        <Link className="button secondary" to="/vehicules"><ArrowLeft size={16} /> Retour au parc</Link>
      </section>
    );
  }

  const statusVariant = vehicle.statut === 'DISPONIBLE' ? 'success'
    : vehicle.statut === 'EN_MISSION' ? 'info'
      : vehicle.statut === 'HORS_SERVICE' ? 'danger'
        : 'warning';

  const assurance = vehicle.assurance || vehicle.documents?.find((document) => document.type === 'ASSURANCE');
  const controleTechnique = vehicle.controleTechnique || vehicle.documents?.find((document) => document.type === 'CONTROLE_TECHNIQUE');
  const photo = vehicle.photoUrl || vehicle.imageUrl || vehicle.photo || vehicleImage;

  return (
    <section className="vehicle-detail">
      <nav className="vehicle-breadcrumb" aria-label="Fil d’Ariane">
        <Link to="/">Tableau de bord</Link>
        <ChevronRight size={14} />
        <Link to="/vehicules">Véhicules</Link>
        <ChevronRight size={14} />
        <span>Détail</span>
      </nav>

      <header className="vehicle-detail-header">
        <div>
          <p className="vehicle-detail-eyebrow">Fiche véhicule</p>
          <div className="vehicle-title-row">
            <h1>{vehicle.immatriculation || 'Véhicule'}</h1>
            <Badge variant={statusVariant}>{getVehicleStatusLabel(vehicle.statut)}</Badge>
          </div>
          <p>{[vehicle.marque, vehicle.modele].filter(Boolean).join(' ') || 'Informations véhicule'}</p>
        </div>
        <div className="vehicle-header-actions">
          <button type="button" className="secondary" onClick={() => window.print()}><Printer size={16} /> Imprimer</button>
          <Link className="button" to={`/vehicules/${id}/edit`}><Edit3 size={16} /> Modifier</Link>
        </div>
      </header>

      {error && <p className="error-banner" role="alert">{error}</p>}

      <div className="vehicle-detail-grid">
        <main className="vehicle-detail-main">
          <section className="vehicle-summary-card">
            <div className="vehicle-photo">
              <img src={photo} alt={`${vehicle.marque || 'Véhicule'} ${vehicle.modele || ''}`.trim()} />
              <span className="vehicle-photo-label">Vue du véhicule</span>
            </div>
            <div className="vehicle-summary-content">
              <div className="vehicle-summary-heading">
                <div>
                  <span className="vehicle-section-label">Informations principales</span>
                  <h2>{[vehicle.marque, vehicle.modele].filter(Boolean).join(' ') || '—'}</h2>
                </div>
                <span className="vehicle-registration">{vehicle.immatriculation || '—'}</span>
              </div>

              <div className="vehicle-spec-grid">
                <div className="vehicle-spec"><CalendarDays size={18} /><span>Année</span><strong>{vehicle.anneeMiseEnCirculation || vehicle.annee || 'Non renseignée'}</strong></div>
                <div className="vehicle-spec"><CarFront size={18} /><span>Capacité</span><strong>{vehicle.capacite != null ? `${vehicle.capacite} places` : '—'}</strong></div>
                <div className="vehicle-spec"><Fuel size={18} /><span>Carburant</span><strong>{vehicle.typeCarburant || vehicle.carburant || 'Non renseigné'}</strong></div>
                <div className="vehicle-spec"><MapPin size={18} /><span>Couleur</span><strong>{vehicle.couleur || 'Non renseignée'}</strong></div>
              </div>

              <div className="vehicle-mileage">
                <div className="vehicle-mileage-icon"><Gauge size={20} /></div>
                <div>
                  <span>Kilométrage</span>
                  <strong>{Number(vehicle.kilometrage || 0).toLocaleString('fr-FR')} km</strong>
                </div>
                <div className="vehicle-mileage-track" aria-label={`${Number(vehicle.kilometrage || 0).toLocaleString('fr-FR')} kilomètres`}>
                  <span style={{ width: `${Math.min(100, (Number(vehicle.kilometrage || 0) / 300000) * 100)}%` }} />
                </div>
              </div>
            </div>
          </section>

          <section className="vehicle-card">
            <div className="vehicle-card-header">
              <div>
                <span className="vehicle-section-label">Administration</span>
                <h2>Papiers du véhicule</h2>
              </div>
              <button type="button" className="button secondary" onClick={() => setModal('document')}><Plus size={16} /> Ajouter un papier</button>
            </div>

            {papiersManquants.map((type) => (
              <div className="papier-manquant" key={type}>
                <AlertTriangle size={18} />
                <span><strong>{labelOf(DOCUMENT_TYPES, type)}</strong> n’est pas enregistré(e).</span>
                <button type="button" className="secondary" onClick={() => setModal('document')}>Ajouter</button>
              </div>
            ))}

            {documents.length === 0 ? (
              <div className="vehicle-empty-state">
                <FileIcon />
                <strong>Aucun papier enregistré</strong>
                <span>Photographiez la carte grise, l’assurance ou la vignette : les dates sont lues automatiquement.</span>
              </div>
            ) : (
              <div className="document-table">
                {documents.map((item, index) => {
                  const status = getDocumentStatus(item);
                  return (
                    <article className={`document-row document-row--${(item.niveauAlerte || 'VALIDE').toLowerCase()}`} key={item.id ?? index}>
                      <div className="document-icon"><ShieldCheck size={18} /></div>
                      <div className="document-main">
                        <strong>{item.libelleType || item.type || 'Document'}</strong>
                        <span>{[item.numero || 'Sans numéro', item.organisme].filter(Boolean).join(' · ')}</span>
                      </div>
                      <div className="document-date"><span>Émission</span><strong>{date(item.dateEmission)}</strong></div>
                      <div className="document-date">
                        <span>Expiration</span>
                        <strong>{date(item.dateExpiration)}</strong>
                        {item.joursRestants != null && <small className="document-delai">{delai(item.joursRestants)}</small>}
                      </div>
                      <Badge variant={status.variant}>{status.label}</Badge>
                      <div className="document-actions">
                        <FichierPreview nom={item.fichier} label={item.libelleType || 'Document'} />
                        {item.id != null && <button type="button" className="icon-button danger-icon" aria-label="Supprimer le papier" onClick={() => setConfirm({ kind: 'documents', id: item.id, title: 'Supprimer ce papier', message: 'Cette action supprimera définitivement le papier et son historique.' })}><Trash2 size={16} /></button>}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          <section className="vehicle-card" id="historique-vehicule">
            <div className="vehicle-card-header">
              <div>
                <span className="vehicle-section-label">Activité</span>
                <h2>Historique du véhicule</h2>
              </div>
              <div className="vehicle-header-actions">
                <button type="button" className="button secondary" onClick={() => setModal('entretien')}><Wrench size={16} /> Entretien</button>
                <button type="button" className="button secondary" onClick={() => setModal('accident')}><AlertTriangle size={16} /> Accident</button>
              </div>
            </div>
            {timeline.length === 0 ? (
              <div className="vehicle-empty-state">
                <Wrench size={24} />
                <strong>Aucun historique</strong>
                <span>Les entretiens et accidents apparaîtront ici.</span>
              </div>
            ) : (
              <div className="vehicle-timeline">
                {timeline.map((item) => (
                  <article className={`timeline-item timeline-item--${item.kind === 'accidents' ? 'danger' : 'info'}`} key={item.id}>
                    <div className="timeline-marker">{item.kind === 'accidents' ? <AlertTriangle size={16} /> : <Wrench size={16} />}</div>
                    <div className="timeline-content">
                      <div className="timeline-heading">
                        <strong>{item.title}</strong>
                        <time>{date(item.date)}</time>
                      </div>
                      <p>{item.description}</p>
                      {item.meta.length > 0 && <div className="timeline-meta">{item.meta.map((value, index) => <span key={index}>{value}</span>)}</div>}
                      {item.amount != null && <p className="timeline-amount">{item.kind === 'accidents' ? 'Dommages' : 'Coût'} : <strong>{money(item.amount)}</strong></p>}
                      {item.files.some((f) => f.nom) && (
                        <div className="timeline-files">
                          {item.files.filter((f) => f.nom).map((f) => <figure key={f.label}><FichierPreview nom={f.nom} label={f.label} /><figcaption>{f.label}</figcaption></figure>)}
                        </div>
                      )}
                      <div className="timeline-actions">
                        {item.raw.id != null && <button type="button" className="text-button danger-text" onClick={() => setConfirm({ kind: item.kind, id: item.raw.id, title: 'Supprimer cet élément', message: 'Cette action supprimera définitivement cet élément.' })}>Supprimer</button>}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </main>

        <aside className="vehicle-detail-sidebar">
          <AlertesPanel vehiculeId={id} limit={4} title="Alertes du véhicule" />

          <section className="vehicle-card">
            <div className="vehicle-card-header vehicle-card-header--compact">
              <div><span className="vehicle-section-label">Historique</span><h2>Synthèse</h2></div>
            </div>
            <div className="historique-stats">
              <div><strong>{entretiens.length}</strong><span>Entretiens</span></div>
              <div><strong>{accidents.length}</strong><span>Accidents</span></div>
              <div><strong>{money(coutEntretiens)}</strong><span>Coût entretiens</span></div>
              <div><strong>{dernierEntretien ? date(dernierEntretien.dateEntretien) : '—'}</strong><span>Dernier entretien</span></div>
            </div>
          </section>

          <section className="vehicle-card vehicle-status-card">
            <div className="vehicle-card-header vehicle-card-header--compact">
              <div><span className="vehicle-section-label">État opérationnel</span><h2>Statut actuel</h2></div>
            </div>
            <div className="status-control">
              <Badge variant={statusVariant}>{getVehicleStatusLabel(vehicle.statut)}</Badge>
              <select className="form-control" value={vehicle.statut || 'DISPONIBLE'} onChange={(event) => changeStatus(event.target.value)}>
                {VEHICLE_STATUS_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </div>
          </section>

          <section className="vehicle-card">
            <div className="vehicle-card-header vehicle-card-header--compact">
              <div><span className="vehicle-section-label">Synthèse</span><h2>Informations complémentaires</h2></div>
            </div>
            <div className="vehicle-info-list">
              <InfoRow icon={<CalendarDays size={17} />} label="Mise en service" value={date(vehicle.dateMiseEnService)} />
              <InfoRow icon={<Wrench size={17} />} label="Prochaine révision" value={date(vehicle.prochaineRevision)} />
              <InfoRow icon={<CircleCheck size={17} />} label="Conformité" value={vehicle.enRegle == null ? 'Non renseignée' : vehicle.enRegle ? 'En règle' : 'À régulariser'} />
              <InfoRow icon={<ShieldCheck size={17} />} label="Assurance" value={assurance ? (assurance.numero || assurance.libelleType || 'Renseignée') : 'Non renseignée'} />
              <InfoRow icon={<ClipboardList size={17} />} label="Contrôle technique" value={controleTechnique ? date(controleTechnique.dateExpiration) : 'Non renseigné'} />
            </div>
          </section>

          <section className="vehicle-card">
            <div className="vehicle-card-header vehicle-card-header--compact">
              <div><span className="vehicle-section-label">Raccourcis</span><h2>Actions rapides</h2></div>
            </div>
            <div className="quick-actions">
              <button type="button" onClick={() => setModal('entretien')}><Wrench size={18} /><span>Planifier un entretien</span><ChevronRight size={16} /></button>
              <button type="button" onClick={() => changeStatus('HORS_SERVICE')}><AlertTriangle size={18} /><span>Signaler une panne</span><ChevronRight size={16} /></button>
              <button type="button" onClick={() => notify('Aucun endpoint de ravitaillement n’est actuellement disponible', 'info')}><Fuel size={18} /><span>Ravitaillement</span><ChevronRight size={16} /></button>
              <button type="button" onClick={() => document.getElementById('historique-vehicule')?.scrollIntoView({ behavior: 'smooth' })}><ClipboardList size={18} /><span>Consulter les rapports</span><ChevronRight size={16} /></button>
            </div>
          </section>
        </aside>
      </div>

      <DocumentForm open={modal === 'document'} onClose={() => setModal(null)} onSubmit={submitDocument} />
      <EntretienForm open={modal === 'entretien'} onClose={() => setModal(null)} onSubmit={submitEntretien} />
      <AccidentForm open={modal === 'accident'} onClose={() => setModal(null)} onSubmit={submitAccident} />

      <ConfirmDialog open={Boolean(confirm)} title={confirm?.title} message={confirm?.message} onCancel={() => setConfirm(null)} onConfirm={() => remove(confirm.kind, confirm.id)} />
      <Toast toast={toast} />
    </section>
  );
}

function InfoRow({ icon, label, value }) {
  return <div className="vehicle-info-row"><span className="vehicle-info-icon">{icon}</span><div><span>{label}</span><strong>{value || '—'}</strong></div></div>;
}

function FileIcon() {
  return <span className="vehicle-empty-icon"><ShieldCheck size={24} /></span>;
}
