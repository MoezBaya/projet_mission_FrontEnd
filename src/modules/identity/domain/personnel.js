import { PERSONNEL_ROLES } from './role.js';
import {
  toPerson,
  toPersonPayload,
  validatePersonBase,
  emptyPerson,
} from './person.js';

export { isValid } from './person.js'; // ← ré-export pour convenance

export const toPersonnel = (dto) => {
  const base = toPerson(dto);
  return base ? { ...base, motDePasse: '' } : null;
};

export function toPayload(personnel) {
  return {
    ...toPersonPayload(personnel),
    motDePasse: personnel.motDePasse?.trim() || null,
  };
}

export function validatePersonnel(personnel) {
  const errors = validatePersonBase(personnel);

  if (!PERSONNEL_ROLES.includes(personnel.role)) {
    errors.role = 'Sélectionnez un rôle valide';
  }

  const password = personnel.motDePasse ?? '';
  const hasPassword = password.length > 0;
  const passwordTooShort = hasPassword && (password.length < 8 || password.length > 72);
  const passwordRequired = !personnel.id && !hasPassword;

  if (passwordRequired || passwordTooShort) {
    errors.motDePasse = 'Le mot de passe doit contenir entre 8 et 72 caractères';
  }

  return errors;
}

export const emptyPersonnel = () => ({
  ...emptyPerson(),
  role: 'DIRECTEUR_LOGISTIQUE',
  motDePasse: '',
});
