export const toVehicule = (dto) => dto ? (
  { ...dto,
    id: dto.id ?? null,
    immatriculation: dto.immatriculation ?? '',
    marque: dto.marque ?? '',
    modele: dto.modele ?? '',
    capacite: dto.capacite ?? 1,
    kilometrage: dto.kilometrage ?? 0,
    disponible: dto.disponible ?? dto.utilisable ?? true,
    statut: normalizeVehicleStatus(dto.statut) ?? (dto.disponible === false || dto.utilisable === false ? 'HORS_SERVICE' : 'DISPONIBLE')
  }) : null;

export const MARQUES = [
  { value: 'RENAULT', label: 'Renault' },
  { value: 'PEUGEOT', label: 'Peugeot' },
  { value: 'CITROEN', label: 'Citroën' },
  { value: 'TOYOTA', label: 'Toyota' },
  { value: 'VOLKSWAGEN', label: 'Volkswagen' },
  { value: 'HYUNDAI', label: 'Hyundai' },
  { value: 'KIA', label: 'Kia' },
  { value: 'FIAT', label: 'Fiat' },
  { value: 'DACIA', label: 'Dacia' },
  { value: 'BMW', label: 'BMW' },
  { value: 'MERCEDES', label: 'Mercedes-Benz' },
  { value: 'AUDI', label: 'Audi' },
  { value: 'FORD', label: 'Ford' },
  { value: 'OPEL', label: 'Opel' },
  { value: 'SUZUKI', label: 'Suzuki' },
  { value: 'MITSUBISHI', label: 'Mitsubishi' },
  { value: 'ISUZU', label: 'Isuzu' },
  { value: 'CHERY', label: 'Chery' },
  { value: 'BYD', label: 'BYD' },
  { value: 'MG', label: 'MG' },
  { value: 'AUTRE', label: 'Autre' }
];

export const MODELES_PAR_MARQUE = {
  RENAULT: [
    { value: 'RENAULT_KANGOO', label: 'Kangoo' },
    { value: 'RENAULT_CLIO', label: 'Clio' },
    { value: 'RENAULT_KWID', label: 'Kwid' },
    { value: 'RENAULT_AUSTRAL', label: 'Austral' }
  ],
  PEUGEOT: [
    { value: 'PEUGEOT_PARTNER', label: 'Partner' },
    { value: 'PEUGEOT_208', label: '208' },
    { value: 'PEUGEOT_RCZ', label: 'RCZ' }
  ],
  CITROEN: [
    { value: 'CITROEN_BERLINGO', label: 'Berlingo' },
    { value: 'CITROEN_C3', label: 'C3' },
    { value: 'CITROEN_C5_AIRCROSS', label: 'C5 Aircross' }
  ],
  TOYOTA: [
    { value: 'TOYOTA_HILUX', label: 'Hilux' },
    { value: 'TOYOTA_COROLLA', label: 'Corolla' },
    { value: 'TOYOTA_YARIS', label: 'Yaris' },
    { value: 'TOYOTA_AYGO_X', label: 'Aygo X' }
  ],
  VOLKSWAGEN: [
    { value: 'VW_CADDY', label: 'Caddy' },
    { value: 'VW_GOLF', label: 'Golf' },
    { value: 'VW_T_ROC', label: 'T-Roc' }
  ],
  HYUNDAI: [{ value: 'HYUNDAI_TUCSON', label: 'Tucson' }, { value: 'HYUNDAI_I10', label: 'i10' }],
  KIA: [{ value: 'KIA_SPORTAGE', label: 'Sportage' }, { value: 'KIA_PICANTO', label: 'Picanto' }],
  FIAT: [{ value: 'FIAT_DUCATO', label: 'Ducato' }, { value: 'FIAT_PANDA', label: 'Panda' }],
  DACIA: [{ value: 'DACIA_DUSTER', label: 'Duster' }, { value: 'DACIA_SANDERO', label: 'Sandero' }, { value: 'DACIA_LOGAN', label: 'Logan' }],
  BMW: [{ value: 'BMW_SERIE_3', label: 'Série 3' }, { value: 'BMW_X3', label: 'X3' }],
  MERCEDES: [{ value: 'MERCEDES_SPRINTER', label: 'Sprinter' }, { value: 'MERCEDES_CLASSE_C', label: 'Classe C' }],
  AUDI: [{ value: 'AUDI_A3', label: 'A3' }, { value: 'AUDI_A4', label: 'A4' }, { value: 'AUDI_Q3', label: 'Q3' }],
  FORD: [{ value: 'FORD_TRANSIT', label: 'Transit' }, { value: 'FORD_RANGER', label: 'Ranger' }],
  OPEL: [{ value: 'OPEL_COMBO', label: 'Combo' }, { value: 'OPEL_CORSA', label: 'Corsa' }],
  SUZUKI: [{ value: 'SUZUKI_SWIFT', label: 'Swift' }, { value: 'SUZUKI_JIMNY', label: 'Jimny' }],
  MITSUBISHI: [{ value: 'MITSUBISHI_L200', label: 'L200' }, { value: 'MITSUBISHI_ASX', label: 'ASX' }],
  ISUZU: [{ value: 'ISUZU_DMAX', label: 'D-Max' }],
  CHERY: [{ value: 'CHERY_TIGGO_4', label: 'Tiggo 4' }],
  BYD: [{ value: 'BYD_ATTO_3', label: 'Atto 3' }],
  MG: [{ value: 'MG_ZS', label: 'ZS' }],
  AUTRE: [{ value: 'AUTRE_MODELE', label: 'Autre modèle' }]
};

export const toPayload = (vehicule) => (
  { 
    immatriculation: vehicule.immatriculation.trim(),
    marque: vehicule.marque.trim(),
    modele: vehicule.modele.trim(),
    capacite: Number(vehicule.capacite),
    kilometrage: Number(vehicule.kilometrage),
    statut: vehicule.statut
  });

export function validateVehicule(v) {
  const errors = {};
  if (!v.immatriculation?.trim())
    errors.immatriculation = 'L’immatriculation est obligatoire';
  else if (v.immatriculation.trim().length > 20)
    errors.immatriculation = 'L’immatriculation ne doit pas dépasser 20 caractères';
  if (!v.marque)
    errors.marque = 'La marque est obligatoire';
  if (!v.modele)
    errors.modele = 'Le modèle est obligatoire';
  if (!Number.isInteger(Number(v.capacite)) || Number(v.capacite) < 1)
    errors.capacite = 'La capacité doit être d’au moins 1 place';
  if (!Number.isFinite(Number(v.kilometrage)) || Number(v.kilometrage) < 0)
    errors.kilometrage = 'Le kilométrage ne peut pas être négatif';
  else if (Number(v.kilometrage) > 9_999_999)
    errors.kilometrage = 'Le kilométrage ne peut pas dépasser 9 999 999 km';
  return errors;
}

export const isValid = (errors) => Object.keys(errors ?? {}).length === 0;

export const emptyVehicule = () => (
  {
    id: null,
    immatriculation: '',
    marque: '',
    modele: '',
    capacite: 1,
    kilometrage: 0,
    disponible: true,
    statut: 'DISPONIBLE'
  }
);

export const VEHICLE_STATUSES = ['DISPONIBLE', 'EN_MISSION', 'EN_MAINTENANCE', 'HORS_SERVICE'];

export const VEHICLE_STATUS_OPTIONS = [
  { value: 'DISPONIBLE', label: 'Disponible' },
  { value: 'EN_MISSION', label: 'En mission' },
  { value: 'EN_MAINTENANCE', label: 'En maintenance' },
  { value: 'HORS_SERVICE', label: 'Hors service' }
];

export function normalizeVehicleStatus(status) {
  if (VEHICLE_STATUSES.includes(status)) return status;
  if (status === 'EN_ENTRETIEN') return 'EN_MAINTENANCE';
  if (status === 'EN_PANNE') return 'HORS_SERVICE';
  if (status === 'INDISPONIBLE') return 'HORS_SERVICE';
  return null;
}

export function getVehicleStatusLabel(status) {
  return VEHICLE_STATUS_OPTIONS.find((option) => option.value === status)?.label ?? status ?? '—';
}

export function getDocumentStatus(document) {
  const niveau = document.niveauAlerte;
  if (niveau === 'EXPIRE' || document.expire) return { variant: 'danger', label: 'Expiré' };
  if (niveau === 'URGENT') return { variant: 'danger', label: 'Urgent' };
  if (niveau === 'ATTENTION') return { variant: 'warning', label: 'À renouveler' };
  if (niveau === 'INFO' || document.expireBientot) return { variant: 'info', label: 'Échéance proche' };
  return { variant: 'success', label: 'Valide' };
}
