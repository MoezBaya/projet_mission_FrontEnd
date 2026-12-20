import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import { getErrorMessage } from '../../../shared/utils/errors.js';
import {
  emptyPersonnel,
  validatePersonnel,
  isValid,
} from '../domain/personnel.js';
import { PERSONNEL_ROLES } from '../domain/role.js';
import { personnelService } from '../application/personnelService.js';

export default function PersonnelFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyPersonnel);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(Boolean(id));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) return;
    personnelService
      .get(id)
      .then((data) => {
        if (!data) setErrors({ global: 'Membre introuvable' });
        else setForm(data);
      })
      .catch((e) => setErrors({ global: getErrorMessage(e) }))
      .finally(() => setLoading(false));
  }, [id]);

  const set = (key, value) =>
    setForm((previous) => ({ ...previous, [key]: value }));

  const fieldError = (name) =>
    errors[name] && <small className="field-error">{errors[name]}</small>;

  async function submit(event) {
    event.preventDefault();

    const validation = validatePersonnel(form);
    if (!isValid(validation)) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setSaving(true);

    try {
      await personnelService.save(form);
      navigate('/personnel', { replace: true });
    } catch (e) {
      const validationErrors =
        e.validationErrors && Object.keys(e.validationErrors).length > 0
          ? e.validationErrors
          : { global: getErrorMessage(e) };
      setErrors(validationErrors);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p>Chargement du membre du personnel…</p>;
  }

  return (
    <section className="page narrow">
      <Link to="/personnel">← Retour au personnel</Link>
      <h1>{id ? 'Modifier le membre' : 'Nouveau membre du personnel'}</h1>

      {errors.global && (
        <p className="error-banner" role="alert">
          {errors.global}
        </p>
      )}

      <form className="form-card" onSubmit={submit} noValidate>
        <label>
          Nom
          <input
            value={form.nom}
            maxLength="100"
            onChange={(e) => set('nom', e.target.value)}
          />
          {fieldError('nom')}
        </label>

        <label>
          Prénom
          <input
            value={form.prenom}
            maxLength="100"
            onChange={(e) => set('prenom', e.target.value)}
          />
          {fieldError('prenom')}
        </label>

        <label>
          CIN
          <input
            value={form.cin}
            inputMode="numeric"
            maxLength="8"
            onChange={(e) => set('cin', e.target.value)}
          />
          {fieldError('cin')}
        </label>

        <label>
          Email
          <input
            type="email"
            value={form.email}
            maxLength="150"
            onChange={(e) => set('email', e.target.value)}
          />
          {fieldError('email')}
        </label>

        <label>
          Téléphone
          <input
            type="tel"
            value={form.telephone}
            maxLength="16"
            onChange={(e) => set('telephone', e.target.value)}
          />
          {fieldError('telephone')}
        </label>

        <label>
          {id ? 'Nouveau mot de passe (facultatif)' : 'Mot de passe'}
          <input
            type="password"
            autoComplete="new-password"
            value={form.motDePasse}
            onChange={(e) => set('motDePasse', e.target.value)}
          />
          {fieldError('motDePasse')}
        </label>

        <label>
          Rôle
          <select
            value={form.role}
            onChange={(e) => set('role', e.target.value)}
          >
            {PERSONNEL_ROLES.map((role) => (
              <option key={role} value={role}>
                {role.replaceAll('_', ' ')}
              </option>
            ))}
          </select>
          {fieldError('role')}
        </label>

        <div className="form-actions">
          <button type="submit" disabled={saving}>
            {saving ? 'Enregistrement…' : 'Enregistrer'}
          </button>
          <Link className="button secondary" to="/personnel">
            Annuler
          </Link>
        </div>
      </form>
    </section>
  );
}
