import { useState } from 'react';
import Modal from '../../../shared/components/Modal.jsx';
import PapierUploader from './PapierUploader.jsx';
import FichierPreview from '../../../shared/components/FichierPreview.jsx';
import { ACCIDENT_TYPES, DOCUMENT_TYPES, ENTRETIEN_TYPES, clean, labelOf } from '../domain/papiers.js';

const Actions = ({ onClose, busy, children }) => (
  <div className="modal-actions">
    <button type="button" className="secondary" onClick={onClose}>Annuler</button>
    <button type="submit" disabled={busy}>{busy ? 'Enregistrement…' : children}</button>
  </div>
);

/** Une étiquette de champ ; surlignée quand la valeur vient de la lecture automatique. */
function Champ({ label, auto, name, children }) {
  return (
    <label className={auto.includes(name) ? 'champ-auto' : ''}>
      <span>{label}{auto.includes(name) && <em className="champ-auto-tag">lu sur le papier</em>}</span>
      {children}
    </label>
  );
}

const DOCUMENT_INITIAL = { type: 'ASSURANCE', numero: '', dateEmission: '', dateExpiration: '', organisme: '', fichier: '' };

export function DocumentForm({ open, onClose, onSubmit }) {
  const [form, setForm] = useState(DOCUMENT_INITIAL);
  const [auto, setAuto] = useState([]);
  const [busy, setBusy] = useState(false);
  const [uploaderKey, setUploaderKey] = useState(0);
  const type = DOCUMENT_TYPES.find((item) => item.value === form.type) ?? DOCUMENT_TYPES[0];
  const set = (name) => (event) => setForm((f) => ({ ...f, [name]: event.target.value }));

  function applyResult(data) {
    const d = data.donnees;
    setForm((f) => ({
      ...f,
      fichier: data.fichier,
      numero: d.numero ?? f.numero,
      dateEmission: d.dateEmission ?? f.dateEmission,
      dateExpiration: type.expiration ? (d.dateExpiration ?? f.dateExpiration) : '',
      organisme: d.organisme ?? f.organisme,
    }));
    setAuto(data.champsExtraits);
  }

  function changeType(event) {
    setForm({ ...DOCUMENT_INITIAL, type: event.target.value });
    setAuto([]);
    setUploaderKey((k) => k + 1);
  }

  function close() {
    setForm(DOCUMENT_INITIAL); setAuto([]); setUploaderKey((k) => k + 1); onClose();
  }

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    const payload = clean({ ...form, dateExpiration: type.expiration ? form.dateExpiration : '' });
    const ok = await onSubmit(payload);
    setBusy(false);
    if (ok) close();
  }

  return (
    <Modal open={open} title="Ajouter un papier" description="Photographiez le papier : les informations importantes sont lues automatiquement." onClose={close}>
      <form className="modal-form" onSubmit={submit}>
        <label><span>Type de papier</span>
          <select value={form.type} onChange={changeType}>
            {DOCUMENT_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </label>
        <PapierUploader key={uploaderKey} type={form.type} label={`Photo : ${type.label.toLowerCase()}`} onResult={applyResult} />
        <Champ label="Numéro" name="numero" auto={auto}><input value={form.numero} onChange={set('numero')} maxLength={100} /></Champ>
        <Champ label="Organisme / assureur" name="organisme" auto={auto}><input value={form.organisme} onChange={set('organisme')} maxLength={100} /></Champ>
        <div className="modal-form-grid">
          <Champ label="Date d’émission" name="dateEmission" auto={auto}><input type="date" required value={form.dateEmission} onChange={set('dateEmission')} /></Champ>
          {type.expiration && <Champ label="Date d’expiration" name="dateExpiration" auto={auto}><input type="date" value={form.dateExpiration} onChange={set('dateExpiration')} /></Champ>}
        </div>
        {type.expiration && <p className="form-hint">Sans date d’expiration, elle est calculée automatiquement selon la durée de validité du papier.</p>}
        <Actions onClose={close} busy={busy}>Ajouter le papier</Actions>
      </form>
    </Modal>
  );
}

const ENTRETIEN_INITIAL = { type: 'VIDANGE', description: '', dateEntretien: '', kilometrage: '', garage: '', numeroFacture: '', montant: '', facture: '' };

export function EntretienForm({ open, onClose, onSubmit }) {
  const [form, setForm] = useState(ENTRETIEN_INITIAL);
  const [auto, setAuto] = useState([]);
  const [busy, setBusy] = useState(false);
  const [uploaderKey, setUploaderKey] = useState(0);
  const set = (name) => (event) => setForm((f) => ({ ...f, [name]: event.target.value }));

  function applyResult(data) {
    const d = data.donnees;
    setForm((f) => ({
      ...f,
      facture: data.fichier,
      dateEntretien: d.dateEvenement ?? f.dateEntretien,
      garage: d.garage ?? f.garage,
      numeroFacture: d.numeroFacture ?? f.numeroFacture,
      montant: d.montant ?? f.montant,
      kilometrage: d.kilometrage ?? f.kilometrage,
    }));
    setAuto(data.champsExtraits.map((c) => (c === 'dateEvenement' ? 'dateEntretien' : c)));
  }

  function close() {
    setForm(ENTRETIEN_INITIAL); setAuto([]); setUploaderKey((k) => k + 1); onClose();
  }

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    const ok = await onSubmit(clean({
      ...form,
      description: form.description.trim() || labelOf(ENTRETIEN_TYPES, form.type),
      kilometrage: Number(form.kilometrage || 0),
      montant: form.montant === '' ? '' : Number(form.montant),
    }));
    setBusy(false);
    if (ok) close();
  }

  return (
    <Modal open={open} title="Ajouter un entretien" description="Joignez la photo de la facture pour remplir le formulaire automatiquement." onClose={close}>
      <form className="modal-form" onSubmit={submit}>
        <PapierUploader key={uploaderKey} type="FACTURE_ENTRETIEN" label="Photo de la facture" onResult={applyResult} />
        <label><span>Type d’entretien</span>
          <select value={form.type} onChange={set('type')}>
            {ENTRETIEN_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </label>
        <label><span>Description</span><input value={form.description} onChange={set('description')} maxLength={500} placeholder="Ex. vidange + filtres" /></label>
        <div className="modal-form-grid">
          <Champ label="Date" name="dateEntretien" auto={auto}><input type="date" required value={form.dateEntretien} onChange={set('dateEntretien')} /></Champ>
          <Champ label="Kilométrage" name="kilometrage" auto={auto}><input type="number" min="0" required value={form.kilometrage} onChange={set('kilometrage')} /></Champ>
        </div>
        <Champ label="Garage" name="garage" auto={auto}><input value={form.garage} onChange={set('garage')} maxLength={100} /></Champ>
        <div className="modal-form-grid">
          <Champ label="N° de facture" name="numeroFacture" auto={auto}><input value={form.numeroFacture} onChange={set('numeroFacture')} maxLength={50} /></Champ>
          <Champ label="Montant TTC (DT)" name="montant" auto={auto}><input type="number" min="0" step="0.001" value={form.montant} onChange={set('montant')} /></Champ>
        </div>
        <Actions onClose={close} busy={busy}>Enregistrer l’entretien</Actions>
      </form>
    </Modal>
  );
}

const ACCIDENT_INITIAL = { type: 'COLLISION', description: '', dateAccident: '', lieu: '', responsable: false, numeroDossier: '', assureur: '', montantDommages: '', constat: '', rapport: '' };

export function AccidentForm({ open, onClose, onSubmit }) {
  const [form, setForm] = useState(ACCIDENT_INITIAL);
  const [auto, setAuto] = useState([]);
  const [busy, setBusy] = useState(false);
  const [uploaderKey, setUploaderKey] = useState(0);
  const set = (name) => (event) => setForm((f) => ({ ...f, [name]: event.target.value }));

  function applyConstat(data) {
    const d = data.donnees;
    setForm((f) => ({
      ...f,
      constat: data.fichier,
      dateAccident: d.dateEvenement ?? f.dateAccident,
      lieu: d.lieu ?? f.lieu,
      numeroDossier: d.numeroDossier ?? f.numeroDossier,
      assureur: d.organisme ?? f.assureur,
    }));
    setAuto(data.champsExtraits.map((c) => ({ dateEvenement: 'dateAccident', organisme: 'assureur' }[c] ?? c)));
  }

  function applyRapport(data) {
    setForm((f) => ({ ...f, rapport: data.fichier, numeroDossier: f.numeroDossier || (data.donnees.numeroDossier ?? '') }));
  }

  function close() {
    setForm(ACCIDENT_INITIAL); setAuto([]); setUploaderKey((k) => k + 1); onClose();
  }

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    const ok = await onSubmit(clean({
      ...form,
      description: form.description.trim() || labelOf(ACCIDENT_TYPES, form.type),
      montantDommages: form.montantDommages === '' ? '' : Number(form.montantDommages),
    }));
    setBusy(false);
    if (ok) close();
  }

  return (
    <Modal open={open} title="Déclarer un accident" description="Photographiez le PV de constat : date, lieu et dossier sont lus automatiquement." onClose={close}>
      <form className="modal-form" onSubmit={submit}>
        <PapierUploader key={`c${uploaderKey}`} type="CONSTAT_ACCIDENT" label="Photo du PV de constat" onResult={applyConstat} />
        <label><span>Type</span>
          <select value={form.type} onChange={set('type')}>
            {ACCIDENT_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </label>
        <label><span>Description</span><input value={form.description} onChange={set('description')} maxLength={500} /></label>
        <div className="modal-form-grid">
          <Champ label="Date" name="dateAccident" auto={auto}><input type="date" required max={new Date().toISOString().slice(0, 10)} value={form.dateAccident} onChange={set('dateAccident')} /></Champ>
          <Champ label="Lieu" name="lieu" auto={auto}><input required value={form.lieu} onChange={set('lieu')} maxLength={200} /></Champ>
        </div>
        <div className="modal-form-grid">
          <Champ label="N° de dossier" name="numeroDossier" auto={auto}><input value={form.numeroDossier} onChange={set('numeroDossier')} maxLength={50} /></Champ>
          <Champ label="Assureur" name="assureur" auto={auto}><input value={form.assureur} onChange={set('assureur')} maxLength={100} /></Champ>
        </div>
        <div className="modal-form-grid">
          <label><span>Montant des dommages (DT)</span><input type="number" min="0" step="0.001" value={form.montantDommages} onChange={set('montantDommages')} /></label>
          <label className="check-line"><input type="checkbox" checked={form.responsable} onChange={(e) => setForm((f) => ({ ...f, responsable: e.target.checked }))} /><span>Notre conducteur est responsable</span></label>
        </div>
        <details className="form-optional">
          <summary>Ajouter un rapport (expertise, police)</summary>
          <PapierUploader key={`r${uploaderKey}`} type="RAPPORT_ACCIDENT" label="Photo du rapport" onResult={applyRapport} />
          {form.rapport && <FichierPreview nom={form.rapport} label="Rapport joint" />}
        </details>
        <Actions onClose={close} busy={busy}>Enregistrer l’accident</Actions>
      </form>
    </Modal>
  );
}
