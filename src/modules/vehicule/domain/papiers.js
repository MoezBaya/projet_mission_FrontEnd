/** Constantes et helpers partagés par les formulaires de papiers, entretiens et accidents. */

export const DOCUMENT_TYPES = [
  { value: 'ASSURANCE', label: 'Assurance', expiration: true },
  { value: 'VIGNETTE', label: 'Vignette', expiration: true },
  { value: 'CARTE_GRISE', label: 'Carte grise', expiration: false },
  { value: 'CONTROLE_TECHNIQUE', label: 'Contrôle technique', expiration: true },
  { value: 'PERMIS', label: 'Permis de conduire', expiration: true },
  { value: 'AUTRE', label: 'Autre', expiration: false },
];

export const ENTRETIEN_TYPES = [
  { value: 'VIDANGE', label: 'Vidange' },
  { value: 'REVISION', label: 'Révision' },
  { value: 'PREVENTIF', label: 'Entretien préventif' },
  { value: 'CURATIF', label: 'Entretien curatif' },
  { value: 'REPARATION', label: 'Réparation' },
  { value: 'CONTROLE_TECHNIQUE', label: 'Contrôle technique' },
  { value: 'AUTRE', label: 'Autre' },
];

export const ACCIDENT_TYPES = [
  { value: 'COLLISION', label: 'Collision' },
  { value: 'VOL', label: 'Vol' },
  { value: 'INCENDIE', label: 'Incendie' },
  { value: 'DEGRADATION', label: 'Dégradation' },
  { value: 'AUTRE', label: 'Autre' },
];

/** Libellés des champs lus par l'OCR, affichés à l'utilisateur. */
export const CHAMPS_LIBELLES = {
  numero: 'Numéro',
  dateEmission: 'Date d’émission',
  dateExpiration: 'Date d’expiration',
  organisme: 'Organisme',
  immatriculation: 'Immatriculation',
  numeroChassis: 'N° de châssis',
  montant: 'Montant',
  numeroFacture: 'N° de facture',
  garage: 'Garage',
  kilometrage: 'Kilométrage',
  dateEvenement: 'Date',
  lieu: 'Lieu',
  numeroDossier: 'N° de dossier',
};

/** Niveaux d'alerte renvoyés par le backend. */
export const NIVEAUX = {
  EXPIRE: { label: 'Expiré', variant: 'danger', tone: 'critique' },
  URGENT: { label: 'Urgent', variant: 'danger', tone: 'urgent' },
  ATTENTION: { label: 'À renouveler', variant: 'warning', tone: 'attention' },
  INFO: { label: 'Échéance proche', variant: 'info', tone: 'info' },
  VALIDE: { label: 'Valide', variant: 'success', tone: 'valide' },
  MANQUANT: { label: 'Manquant', variant: 'warning', tone: 'attention' },
};

export const GRAVITES = {
  CRITIQUE: { label: 'Critique', tone: 'critique' },
  URGENT: { label: 'Urgent', tone: 'urgent' },
  ATTENTION: { label: 'Attention', tone: 'attention' },
  INFO: { label: 'Information', tone: 'info' },
};

/** Remplace les chaînes vides par null : le backend refuse "" pour une date ou un nombre. */
export const clean = (values) => Object.fromEntries(
  Object.entries(values).map(([key, value]) => [key, value === '' || value === undefined ? null : value]),
);

export const dateFr = (value) => (value ? new Date(value).toLocaleDateString('fr-FR') : '—');

export const money = (value) => (value == null ? '—' : `${Number(value).toLocaleString('fr-FR', {
  minimumFractionDigits: 3, maximumFractionDigits: 3,
})} DT`);

export function delai(jours) {
  if (jours == null) return '';
  if (jours < -1) return `expiré depuis ${-jours} jours`;
  if (jours === -1) return 'expiré hier';
  if (jours === 0) return 'expire aujourd’hui';
  if (jours === 1) return 'expire demain';
  return `expire dans ${jours} jours`;
}

export const labelOf = (list, value) => list.find((item) => item.value === value)?.label ?? value ?? '—';
