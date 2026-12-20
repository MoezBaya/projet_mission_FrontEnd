export const MISSION_STATUSES = ['PLANIFIEE', 'EN_COURS', 'TERMINEE', 'ANNULEE'];

export const emptyMission = () => ({
  id: null,
  vehiculeId: null,
  chauffeurId: null,
  dateDebut: '',
  dateFin: '',
  statut: 'PLANIFIEE',
  description: '',
});

export function validateMission(mission) {
  const errors = {};
  if (!mission.vehiculeId) errors.vehiculeId = 'Le véhicule est obligatoire';
  if (!mission.chauffeurId) errors.chauffeurId = 'Le chauffeur est obligatoire';
  if (!mission.dateDebut) errors.dateDebut = 'La date de début est obligatoire';
  if (!mission.dateFin) errors.dateFin = 'La date de fin est obligatoire';
  if (mission.dateDebut && mission.dateFin && mission.dateFin < mission.dateDebut) {
    errors.dateFin = 'La date de fin doit suivre la date de début';
  }
  return errors;
}

export const toPayload = (mission) => ({
  vehiculeId: Number(mission.vehiculeId),
  chauffeurId: Number(mission.chauffeurId),
  dateDebut: mission.dateDebut,
  dateFin: mission.dateFin,
  statut: mission.statut,
  description: mission.description?.trim() ?? '',
});
