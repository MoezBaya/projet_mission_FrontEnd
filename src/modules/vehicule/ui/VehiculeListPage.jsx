import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../../../shared/auth/useAuth.js';
import DirectoryPage from '../../../shared/components/DirectoryPage.jsx';
import { getErrorMessage } from '../../../shared/utils/errors.js';
import { vehiculeService } from '../application/vehiculeService.js';
import { getVehicleStatusLabel, normalizeVehicleStatus } from '../domain/vehicule.js';

const statusLabel = (vehicle) => normalizeVehicleStatus(vehicle.statut) || (vehicle.disponible ? 'DISPONIBLE' : 'HORS_SERVICE');

export default function VehiculeListPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const canManage = ['DIRECTEUR', 'CHEF_DE_PARC'].includes(user?.role);
  useEffect(() => { vehiculeService.list().then(setItems).catch((e) => setError(getErrorMessage(e))).finally(() => setLoading(false)); }, []);

  const remove = useCallback(async (vehicle) => {
    if (!window.confirm(`Supprimer le véhicule ${vehicle.immatriculation} ?`)) return;
    try {
      await vehiculeService.remove(vehicle.id);
      setItems((rows) => rows.filter((row) => row.id !== vehicle.id));
    } catch (e) { setError(getErrorMessage(e)); }
  }, []);
  const searchFields = useCallback((vehicle) => [vehicle.immatriculation, vehicle.marque, vehicle.modele, getVehicleStatusLabel(statusLabel(vehicle))].filter(Boolean), []);
  const summaryCards = [
    { label: 'Véhicules au total', value: items.length, tone: 'total' },
    { label: 'Disponibles', value: items.filter((item) => statusLabel(item) === 'DISPONIBLE').length, tone: 'available' },
    { label: 'En mission', value: items.filter((item) => statusLabel(item) === 'EN_MISSION').length, tone: 'mission' },
    { label: 'En maintenance', value: items.filter((item) => statusLabel(item) === 'EN_MAINTENANCE').length, tone: 'maintenance' },
    { label: 'Hors service', value: items.filter((item) => statusLabel(item) === 'HORS_SERVICE').length, tone: 'panne' },
  ];

  return <DirectoryPage
    eyebrow="PARC AUTOMOBILE" title="Gestion des véhicules"
    description="Consultez les véhicules enregistrés dans votre parc."
    entityLabel="véhicule" addTo="/vehicules/new" addLabel="＋ Ajouter un véhicule"
    rows={items} loading={loading} error={error} canManage={canManage} onDelete={remove}
    detailTo={(vehicle) => `/vehicules/${vehicle.id}`}
    editTo={(vehicle) => `/vehicules/${vehicle.id}/edit`} searchFields={searchFields} summaryCards={summaryCards}
    columns={[
      { key: 'registration', label: 'Immatriculation', render: (vehicle) => vehicle.immatriculation || '—' },
      { key: 'vehicle', label: 'Véhicule', render: (vehicle) => [vehicle.marque, vehicle.modele].filter(Boolean).join(' ') || '—' },
      { key: 'capacity', label: 'Capacité', render: (vehicle) => `${vehicle.capacite} places` },
      { key: 'mileage', label: 'Kilométrage', render: (vehicle) => `${Number(vehicle.kilometrage).toLocaleString('fr-FR')} km` },
      { key: 'status', label: 'État', render: (vehicle) => <span className={`status-pill ${statusLabel(vehicle) === 'DISPONIBLE' ? '' : 'muted'}`}>{getVehicleStatusLabel(statusLabel(vehicle))}</span> },
    ]}
    filters={{ label: 'Filtrer par état', options: [{ value: 'all', label: 'Tous les véhicules' }, { value: 'DISPONIBLE', label: 'Disponibles' }, { value: 'EN_MISSION', label: 'En mission' }, { value: 'EN_MAINTENANCE', label: 'En maintenance' }, { value: 'HORS_SERVICE', label: 'Hors service' }], matches: (vehicle, value) => statusLabel(vehicle) === value }}
    emptyTitle="Aucun véhicule" emptyDescription="Les véhicules apparaîtront ici une fois enregistrés."
  />;
}
