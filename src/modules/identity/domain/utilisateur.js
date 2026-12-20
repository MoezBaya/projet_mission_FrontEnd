import { Role } from './role.js';
import { toPerson, toPersonPayload, validatePersonBase, emptyPerson } from './person.js';

export const toUtilisateur = (dto) => {
  const base = toPerson(dto);
  return base ? { ...base, role: base.role || Role.CHAUFFEUR } : null;
};

export const toPayload = toPersonPayload;

export function validateUtilisateur(u) {
  const errors = validatePersonBase(u);
  if (!Object.values(Role).includes(u.role)) {
    errors.role = 'Rôle invalide';
  }
  return errors;
}

export const emptyUtilisateur = () => ({
  ...emptyPerson(),
  role: Role.CHAUFFEUR,
});