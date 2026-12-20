// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/modules/chauffeur/ui/ChauffeurFormPage.jsx
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { chauffeurService } from '../application/chauffeurService.js';
import { CATEGORIES_PERMIS, emptyChauffeur, formatLocalDate, parseLocalDate, validateChauffeur } from '../domain/chauffeur.js';
import { getErrorMessage } from '../../../shared/utils/errors.js';
import PermisUploader from './PermisUploader.jsx';

export default function ChauffeurFormPage() {
  const { id } = useParams(); const navigate = useNavigate();
  const [form, setForm] = useState(emptyChauffeur); const [errors, setErrors] = useState({}); const [loading, setLoading] = useState(Boolean(id)); const [saving, setSaving] = useState(false);
  useEffect(() => { if (id) chauffeurService.get(id).then(setForm).catch((e) => setErrors({ global: getErrorMessage(e) })).finally(() => setLoading(false)); }, [id]);
  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  async function submit(event) {
    event.preventDefault(); const validation = validateChauffeur(form); setErrors(validation);
    if (Object.keys(validation).length) return;
    setSaving(true);
    try { await chauffeurService.save(form); navigate('/chauffeurs'); }
    catch (error) { setErrors(error.validationErrors ?? { global: getErrorMessage(error) }); }
    finally { setSaving(false); }
  }
  const fieldError = (name) => errors[name] && <small className="field-error">{errors[name]}</small>;
  if (loading) return <p>Chargement du chauffeur…</p>;
  return <section className="page narrow"><Link to="/chauffeurs">← Retour aux chauffeurs</Link><h1>{id ? 'Modifier le chauffeur' : 'Nouveau chauffeur'}</h1>
    {errors.global && <p role="alert" className="error-banner">{errors.global}</p>}
    <form className="form-card" onSubmit={submit} noValidate>
      {!id && <PermisUploader onExtracted={(data) => setForm((current) => ({
        ...current,
        nom: data.nom ?? current.nom,
        prenom: data.prenom ?? current.prenom,
        cin: data.cin ?? current.cin,
        numeroPermis: data.numeroPermis ?? current.numeroPermis,
        categoriePermis: data.categoriePermis ?? current.categoriePermis,
        datePermis: parseLocalDate(data.dateExpirationPermis),
      }))} />}
      <h2>Identité</h2>
      {['nom', 'prenom', 'cin', 'email', 'telephone'].map((key) => <label key={key}>{({ nom: 'Nom', prenom: 'Prénom', cin: 'CIN', email: 'Adresse email', telephone: 'Téléphone' })[key]}
        <input type={key === 'email' ? 'email' : 'text'} value={form[key]} disabled={Boolean(id && ['cin', 'email'].includes(key))} onChange={(e) => set(key, e.target.value)} />{fieldError(key)}</label>)}
      {!id && <label>Mot de passe initial<input type="password" autoComplete="new-password" value={form.motDePasse} onChange={(e) => set('motDePasse', e.target.value)} />{fieldError('motDePasse')}</label>}
      <h2>Permis</h2>
      <label>Numéro de permis<input value={form.numeroPermis} onChange={(e) => set('numeroPermis', e.target.value)} />{fieldError('numeroPermis')}</label>
      <label>Catégorie de permis<select value={form.categoriePermis} onChange={(e) => set('categoriePermis', e.target.value)}><option value="">Choisir</option>{CATEGORIES_PERMIS.map((category) => <option key={category}>{category}</option>)}</select>{fieldError('categoriePermis')}</label>
      <label>Date du permis<input type="date" value={formatLocalDate(form.datePermis) ?? ''} onChange={(e) => set('datePermis', parseLocalDate(e.target.value))} />{fieldError('datePermis')}</label>
      <label className="check-label"><input type="checkbox" checked={form.disponible} onChange={(e) => set('disponible', e.target.checked)} /> Disponible</label>
      <div className="form-actions"><button type="submit" disabled={saving}>{saving ? 'Enregistrement…' : 'Enregistrer'}</button><Link className="button secondary" to="/chauffeurs">Annuler</Link></div>
    </form>
  </section>;
}
