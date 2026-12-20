// -----------------------------------------------------------------------------
// Modèle "Personne" : champs et validations communs à Utilisateur et Personnel
// -----------------------------------------------------------------------------

export const emptyPerson = () => ({
  id: null,
  nom: '',
  prenom: '',
  cin: '',
  email: '',
  telephone: '',
  role: '',
});

export const toPerson = (dto) =>
  dto
    ? {
        id: dto.id ?? null,
        nom: dto.nom ?? '',
        prenom: dto.prenom ?? '',
        cin: dto.cin ?? '',
        email: String(dto.email ?? '').toLowerCase(),
        telephone: dto.telephone ?? '',
        role: dto.role ?? '',
      }
    : null;

export const toPersonPayload = (p) => ({
  nom: (p.nom ?? '').trim(),
  prenom: (p.prenom ?? '').trim(),
  cin: (p.cin ?? '').trim(),
  email: (p.email ?? '').trim().toLowerCase(),
  telephone: (p.telephone ?? '').trim(),
  role: p.role,
});

export function validatePersonBase(p) {
  const errors = {};

  if (!p.nom?.trim()) errors.nom = 'Le nom est obligatoire';
  else if (p.nom.trim().length > 100) errors.nom = 'Le nom ne peut pas dépasser 100 caractères';

  if (!p.prenom?.trim()) errors.prenom = 'Le prénom est obligatoire';
  else if (p.prenom.trim().length > 100) errors.prenom = 'Le prénom ne peut pas dépasser 100 caractères';

  if (!/^\d{8}$/.test((p.cin ?? '').trim())) {
    errors.cin = 'Le CIN doit contenir 8 chiffres';
  }

  const email = (p.email ?? '').trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 150) {
    errors.email = 'Adresse email invalide (150 caractères maximum)';
  }

  if (!/^\+?\d{8,15}$/.test((p.telephone ?? '').trim())) {
    errors.telephone = 'Le téléphone doit contenir 8 à 15 chiffres, avec + facultatif';
  }

  return errors;
}

// -----------------------------------------------------------------------------
// Helper : un objet d'erreurs est "valide" s'il est vide
// -----------------------------------------------------------------------------

export const isValid = (errors) => Object.keys(errors ?? {}).length === 0;