import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getErrorMessage } from '../../../shared/utils/errors.js';
import { chauffeurService } from '../../chauffeur/application/chauffeurService.js';
import { vehiculeService } from '../../vehicule/application/vehiculeService.js';
import { missionService } from '../application/missionService.js';
import { emptyMission, MISSION_STATUSES, validateMission } from '../domain/mission.js';

export default function MissionFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyMission);
  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([vehiculeService.list(), chauffeurService.list(0, 100)])
      .then(([vehicleData, driverData]) => {
        setVehicles(Array.isArray(vehicleData) ? vehicleData : []);
        setDrivers(driverData.content ?? []);
        if (id) return missionService.trouver(id).then(setForm);
      })
      .catch((e) => setErrors({ global: getErrorMessage(e) }))
      .finally(() => setLoading(false));
  }, [id]);

  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  async function submit(event) {
    event.preventDefault();
    const validation = validateMission(form);
    setErrors(validation);
    if (Object.keys(validation).length) return;
    try {
      await missionService.sauvegarder(form);
      navigate('/missions');
    } catch (e) {
      setErrors(e.validationErrors ?? { global: getErrorMessage(e) });
    }
  }
  if (loading) return <p className="center-state">Chargement…</p>;
  return (
    <section className="page narrow">
      <Link to="/missions">← Retour aux missions</Link>
      <h1>{id ? 'Modifier la mission' : 'Nouvelle mission'}</h1>
      {errors.global && <p className="error-banner" role="alert">{errors.global}</p>}
      <form className="form-card" onSubmit={submit} noValidate>
        <label>Véhicule<select value={form.vehiculeId ?? ''} onChange={(event) => set('vehiculeId', event.target.value)}><option value="">Choisir</option>{vehicles.filter((vehicle) => vehicle.utilisable !== false).map((vehicle) => <option key={vehicle.id} value={vehicle.id}>{vehicle.immatriculation} · {vehicle.marque}</option>)}</select>{errors.vehiculeId && <small className="field-error">{errors.vehiculeId}</small>}</label>
        <label>Chauffeur<select value={form.chauffeurId ?? ''} onChange={(event) => set('chauffeurId', event.target.value)}><option value="">Choisir</option>{drivers.filter((driver) => driver.disponible).map((driver) => <option key={driver.id} value={driver.id}>{driver.prenom} {driver.nom}</option>)}</select>{errors.chauffeurId && <small className="field-error">{errors.chauffeurId}</small>}</label>
        <label>Date de début<input type="datetime-local" value={form.dateDebut} onChange={(event) => set('dateDebut', event.target.value)} />{errors.dateDebut && <small className="field-error">{errors.dateDebut}</small>}</label>
        <label>Date de fin<input type="datetime-local" value={form.dateFin} onChange={(event) => set('dateFin', event.target.value)} />{errors.dateFin && <small className="field-error">{errors.dateFin}</small>}</label>
        <label>Statut<select value={form.statut} onChange={(event) => set('statut', event.target.value)}>{MISSION_STATUSES.map((status) => <option key={status}>{status}</option>)}</select></label>
        <label>Description<textarea className="form-control" rows="4" value={form.description} onChange={(event) => set('description', event.target.value)} /></label>
        <div className="form-actions"><button type="submit">Enregistrer</button><Link className="button secondary" to="/missions">Annuler</Link></div>
      </form>
    </section>
  );
}
