export const Role = Object.freeze({
  DIRECTEUR: 'DIRECTEUR',
  DIRECTEUR_LOGISTIQUE: 'DIRECTEUR_LOGISTIQUE',
  CHEF_DE_PARC: 'CHEF_DE_PARC',
  CHAUFFEUR: 'CHAUFFEUR',
});

export const PERSONNEL_ROLES = Object.freeze([
  Role.DIRECTEUR,
  Role.DIRECTEUR_LOGISTIQUE,
  Role.CHEF_DE_PARC,
]);

export const isDirecteur = (u) => u?.role === Role.DIRECTEUR;
export const isDirecteurLogistique = (u) => u?.role === Role.DIRECTEUR_LOGISTIQUE;
export const isChefDeParc = (u) => u?.role === Role.CHEF_DE_PARC;
export const isChauffeur = (u) => u?.role === Role.CHAUFFEUR;
export const estPersonnel = (u) => PERSONNEL_ROLES.includes(u?.role);