export const CATEGORIES_PERMIS = ['A', 'B', 'C', 'D', 'E'];

export function parseLocalDate(value) {
  if (!value) return null;
  let year; let month; let day;
  if (Array.isArray(value)) 
    [year, month, day] = value;
  else {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) return null;
    [, year, month, day] = match.map(Number);
  }
  
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  
  return date.getFullYear() === Number(year) &&
                              date.getMonth() === Number(month) - 1 &&
                              date.getDate() === Number(day) ? date : null;
}

export function formatLocalDate(value) {
  if (!value) 
    return null;

  const date = value instanceof Date ? value : parseLocalDate(value);
  
  if (!date || Number.isNaN(date.getTime())) 
    return null;

  return `${date
    .getFullYear()}-${String(date.getMonth() + 1)
      .padStart(2, '0')}-${String(date.getDate())
        .padStart(2, '0')
      }`;
}

export const toChauffeur = (dto) => dto ? ({
  id: dto.id ?? null,
  utilisateurId: dto.utilisateurId ?? null,
  nom: dto.nom ?? '',
  prenom: dto.prenom ?? '',
  cin: dto.cin ?? '',
  email: dto.email ?? '',
  telephone: dto.telephone ?? '',
  numeroPermis: dto.numeroPermis ?? '',
  categoriePermis: dto.categoriePermis ?? '',
  datePermis: parseLocalDate(dto.datePermis),
  disponible: dto.disponible ?? true,
}) : null;

export function toPayload(chauffeur) {
  const common = {
    nom: chauffeur.nom.trim(), 
    prenom: chauffeur.prenom.trim(),
    telephone: chauffeur.telephone.trim(),
    numeroPermis: chauffeur.numeroPermis.trim(),
    categoriePermis: chauffeur.categoriePermis,
    datePermis: formatLocalDate(chauffeur.datePermis),
  };
  return chauffeur.id ? common : {
    ...common, cin: chauffeur.cin.trim(),
    email: chauffeur.email.trim().toLowerCase(),
    motDePasse: chauffeur.motDePasse,
  };
}

export function validateChauffeur(chauffeur, now = new Date()) {
  const errors = {};
  if (!chauffeur.nom?.trim()) errors.nom = 'Le nom est obligatoire';
  if (!chauffeur.prenom?.trim()) errors.prenom = 'Le prénom est obligatoire';
  if (!/^\d{8}$/.test(chauffeur.cin ?? '')) errors.cin = 'Le CIN doit contenir 8 chiffres';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(chauffeur.email ?? '')) errors.email = 'Adresse email invalide';
  if (!/^\+216\d{8}$/.test(chauffeur.telephone ?? '')) errors.telephone = 'Format attendu : +216XXXXXXXX';
  if (!chauffeur.id && (chauffeur.motDePasse?.length < 8 || chauffeur.motDePasse?.length > 72)) errors.motDePasse = 'Le mot de passe doit contenir entre 8 et 72 caractères';
  if (!chauffeur.numeroPermis?.trim()) errors.numeroPermis = 'Le numéro de permis est obligatoire';
  if (!CATEGORIES_PERMIS.includes(chauffeur.categoriePermis)) errors.categoriePermis = 'Catégorie invalide';
  
  const permitDate = formatLocalDate(chauffeur.datePermis);
  
  if (!permitDate) errors.datePermis = 'La date de permis est obligatoire';
  else if (permitDate >= formatLocalDate(now)) errors.datePermis = 'La date du permis doit être passée';
  return errors;
}

export const emptyChauffeur = () => ({ id: null, utilisateurId: null, nom: '', prenom: '', cin: '', email: '', telephone: '', motDePasse: '', numeroPermis: '', categoriePermis: '', datePermis: null, disponible: true });
