// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/modules/identity/domain/utilisateur.js

export const Role = Object.freeze({
  DIRECTEUR: 'DIRECTEUR',
  CHAUFFEUR: 'CHAUFFEUR',
});

export const toUtilisateur = (dto) => {
  if (!dto) return null;
  return {
    id: dto.id ?? null,
    nom: dto.nom ?? '',
    prenom: dto.prenom ?? '',
    cin: dto.cin ?? '',
    email: (dto.email ?? '').toLowerCase(),
    telephone: dto.telephone ?? '',
    role: dto.role ?? Role.CHAUFFEUR,
  };
};

export const toPayload = (u) => ({
  nom: u.nom.trim(),
  prenom: u.prenom.trim(),
  cin: u.cin.trim(),
  email: u.email.trim().toLowerCase(),
  telephone: u.telephone.trim(),
  role: u.role,
});

export function validateUtilisateur(u) {
  const errors = {};
  if (!u.nom?.trim()) errors.nom = 'Nom requis';
  if (!u.prenom?.trim()) errors.prenom = 'Prénom requis';
  if (!/^\d{8}$/.test(u.cin ?? '')) errors.cin = 'CIN doit contenir 8 chiffres';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(u.email ?? '')) errors.email = 'Email invalide';
  if (!/^\+216\d{8}$/.test(u.telephone ?? '')) errors.telephone = 'Format +216XXXXXXXX';
  if (!Object.values(Role).includes(u.role)) errors.role = 'Rôle invalide';
  return errors;
}

export const isValid = (errors) => Object.keys(errors).length === 0;

export const emptyUtilisateur = () => ({
  id: null, nom: '', prenom: '', cin: '', email: '', telephone: '', role: Role.CHAUFFEUR,
});

/** Helpers de permission — utilisés par RequireRole et la navigation. */
export const isDirecteur = (u) => u?.role === Role.DIRECTEUR;
export const isChauffeur = (u) => u?.role === Role.CHAUFFEUR;
