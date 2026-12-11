// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/modules/vehicule/domain/vehicule.js
export const toVehicule = (dto) => dto ? ({ id: dto.id ?? null, immatriculation: dto.immatriculation ?? '', marque: dto.marque ?? '', modele: dto.modele ?? '', capacite: dto.capacite ?? 1, kilometrage: dto.kilometrage ?? 0, disponible: dto.disponible ?? true, statut: dto.statut ?? null }) : null;
export const toPayload = (vehicule) => ({ immatriculation: vehicule.immatriculation.trim(), marque: vehicule.marque.trim(), modele: vehicule.modele.trim(), capacite: Number(vehicule.capacite), kilometrage: Number(vehicule.kilometrage) });
export function validateVehicule(v) {
  const errors = {};
  if (!v.immatriculation?.trim()) errors.immatriculation = 'L’immatriculation est obligatoire';
  if (!v.marque?.trim()) errors.marque = 'La marque est obligatoire';
  if (!v.modele?.trim()) errors.modele = 'Le modèle est obligatoire';
  if (!Number.isInteger(Number(v.capacite)) || Number(v.capacite) < 1) errors.capacite = 'La capacité doit être d’au moins 1 place';
  if (!Number.isFinite(Number(v.kilometrage)) || Number(v.kilometrage) < 0) errors.kilometrage = 'Le kilométrage ne peut pas être négatif';
  return errors;
}
export const emptyVehicule = () => ({ id: null, immatriculation: '', marque: '', modele: '', capacite: 1, kilometrage: 0, disponible: true });
