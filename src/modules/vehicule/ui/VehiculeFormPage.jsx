// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/modules/vehicule/ui/VehiculeFormPage.jsx
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { vehiculeService } from '../application/vehiculeService.js';
import { emptyVehicule, validateVehicule } from '../domain/vehicule.js';
import { getErrorMessage } from '../../../shared/utils/errors.js';

export default function VehiculeFormPage() {
  const { id } = useParams(); const navigate = useNavigate(); const [form, setForm] = useState(emptyVehicule); const [errors, setErrors] = useState({}); const [loading, setLoading] = useState(Boolean(id)); const [saving, setSaving] = useState(false);
  useEffect(() => { if (id) vehiculeService.get(id).then(setForm).catch((e) => setErrors({ global: getErrorMessage(e) })).finally(() => setLoading(false)); }, [id]);
  const set = (key, value) => setForm((previous) => ({ ...previous, [key]: value }));
  async function submit(event) { event.preventDefault(); const validation = validateVehicule(form); setErrors(validation); if (Object.keys(validation).length) return; setSaving(true); try { await vehiculeService.save(form); navigate('/vehicules'); } catch (e) { setErrors(e.validationErrors ?? { global: getErrorMessage(e) }); } finally { setSaving(false); } }
  const error = (name) => errors[name] && <small className="field-error">{errors[name]}</small>;
  if (loading) return <p>Chargement du véhicule…</p>;
  return <section className="page narrow"><Link to="/vehicules">← Retour au parc</Link><h1>{id ? 'Modifier le véhicule' : 'Ajouter un véhicule'}</h1>{errors.global && <p className="error-banner" role="alert">{errors.global}</p>}
    <form className="form-card" onSubmit={submit} noValidate><label>Immatriculation<input value={form.immatriculation} onChange={(e) => set('immatriculation', e.target.value)} />{error('immatriculation')}</label><label>Marque<input value={form.marque} onChange={(e) => set('marque', e.target.value)} />{error('marque')}</label><label>Modèle<input value={form.modele} onChange={(e) => set('modele', e.target.value)} />{error('modele')}</label><label>Capacité (places)<input type="number" min="1" value={form.capacite} onChange={(e) => set('capacite', e.target.value)} />{error('capacite')}</label><label>Kilométrage<input type="number" min="0" value={form.kilometrage} onChange={(e) => set('kilometrage', e.target.value)} />{error('kilometrage')}</label><div className="form-actions"><button disabled={saving}>{saving ? 'Enregistrement…' : 'Enregistrer'}</button><Link className="button secondary" to="/vehicules">Annuler</Link></div></form>
  </section>;
}
