export const TAILLE_MAX_COMPTEUR = 5 * 1024 * 1024;
export const TYPES_COMPTEUR_ACCEPTES = ['image/jpeg', 'image/png'];

export function validerFichierCompteur(file) {
  if (!file) return 'Aucun fichier sélectionné';
  if (!TYPES_COMPTEUR_ACCEPTES.includes(file.type)) {
    return 'Format non supporté (JPEG ou PNG uniquement)';
  }
  if (file.size > TAILLE_MAX_COMPTEUR) {
    return 'L’image dépasse 5 Mo';
  }
  return null;
}

export function formaterKilometrage(kilometrage) {
  if (kilometrage == null) return '—';
  return `${Number(kilometrage).toLocaleString('fr-FR')} km`;
}

export function estKilometragePlausible(kilometrage) {
  return Number.isFinite(kilometrage) &&
    Number(kilometrage) >= 0 &&
    Number(kilometrage) <= 9_999_999;
}
