import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { vehiculeService } from '../application/vehiculeService.js';
import {
  emptyVehicule,
  isValid,
  MARQUES,
  MODELES_PAR_MARQUE,
  VEHICLE_STATUS_OPTIONS,
  validateVehicule
} from '../domain/vehicule.js';
import { getErrorMessage } from '../../../shared/utils/errors.js';
import CompteurUploader from './CompteurUploader.jsx';

export default function VehiculeFormPage() {
  const { id } = useParams(); const navigate = useNavigate(); const [form, setForm] = useState(emptyVehicule); const [errors, setErrors] = useState({}); const [loading, setLoading] = useState(Boolean(id)); const [saving, setSaving] = useState(false);
  useEffect(() => { if (id) vehiculeService.get(id).then(setForm).catch((e) => setErrors({ global: getErrorMessage(e) })).finally(() => setLoading(false)); }, [id]);
  const set = (key, value) => setForm((previous) => ({ ...previous, [key]: value }));
  const [extractedFromOcr, setExtractedFromOcr] = useState(false);
  const handleMarqueChange = useCallback((marque) => setForm((previous) => ({ ...previous, marque, modele: '' })), []);
  const handleKilometrageExtrait = useCallback((kilometrage) => {
    setForm((previous) => ({ ...previous, kilometrage }));
    setExtractedFromOcr(true);
  }, []);
  async function submit(event) {
    event.preventDefault();
    const validation = validateVehicule(form);
    if (!isValid(validation)) {
      setErrors(validation);
      return;
    }
    setErrors({});
    setSaving(true);
    try {
      await vehiculeService.save({ ...form, statut: id ? form.statut : 'DISPONIBLE' });
      navigate('/vehicules', { replace: true });
    } catch (e) {
      setErrors(e.validationErrors && Object.keys(e.validationErrors).length
        ? e.validationErrors
        : { global: getErrorMessage(e) });
    } finally {
      setSaving(false);
    }
  }
  const error = (name) => errors[name] && <small className="field-error">{errors[name]}</small>;
  if (loading) return <p>Chargement du véhicule…</p>;
  return <section className="page narrow"><Link to="/vehicules">← Retour au parc</Link><h1>{id ? 'Modifier le véhicule' : 'Ajouter un véhicule'}</h1>{errors.global && <p className="error-banner" role="alert">{errors.global}</p>}
    <form className="form-card" onSubmit={submit} noValidate>
      <label>Immatriculation<input value={form.immatriculation} maxLength="20" onChange={(e) => set('immatriculation', e.target.value)} />{error('immatriculation')}</label>
      <label>
        Marque
        <select value={form.marque} onChange={(e) => handleMarqueChange(e.target.value)}>
          <option value="">-- Sélectionner --</option>
          {form.marque && !MARQUES.some((marque) => marque.value === form.marque) && (
            <option value={form.marque}>{form.marque}</option>
          )}
          {MARQUES.map((marque) => <option key={marque.value} value={marque.value}>{marque.label}</option>)}
        </select>
        {error('marque')}
      </label>
      <label>
        Modèle
        <select value={form.modele} onChange={(e) => set('modele', e.target.value)} disabled={!form.marque}>
          <option value="">-- Sélectionner --</option>
          {form.modele && !(MODELES_PAR_MARQUE[form.marque] ?? []).some((modele) => modele.value === form.modele) && (
            <option value={form.modele}>{form.modele}</option>
          )}
          {(MODELES_PAR_MARQUE[form.marque] ?? []).map((modele) => <option key={modele.value} value={modele.value}>{modele.label}</option>)}
        </select>
        {error('modele')}
      </label>
      <label>Capacité (places)<input type="number" min="1" value={form.capacite} onChange={(e) => set('capacite', e.target.value)} />{error('capacite')}</label>
      <div className="uploader-section">
        <h2>Scanner le compteur</h2>
        <p className="lead">Téléchargez une photo du compteur pour extraire automatiquement le kilométrage.</p>
        <CompteurUploader onExtracted={handleKilometrageExtrait} />
      </div>
      <label>
        Kilométrage
        <input type="number" min="0" max="9999999" value={form.kilometrage} onChange={(e) => set('kilometrage', e.target.value)} />
        {extractedFromOcr && <small className="hint">Valeur extraite automatiquement — vérifiez et corrigez si besoin.</small>}
        {error('kilometrage')}
      </label>
      {id ? (
        <label>Statut<select value={form.statut || 'DISPONIBLE'} onChange={(e) => set('statut', e.target.value)}>{VEHICLE_STATUS_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>
      ) : (
        <label>Statut<input value="Disponible" disabled /><small className="hint">Un nouveau véhicule est toujours en statut « Disponible ».</small></label>
      )}
      <div className="form-actions"><button disabled={saving}>{saving ? 'Enregistrement…' : 'Enregistrer'}</button><Link className="button secondary" to="/vehicules">Annuler</Link></div>
    </form>
  </section>;
}
