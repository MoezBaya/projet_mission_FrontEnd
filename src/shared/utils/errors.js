// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/shared/utils/errors.js
export function getErrorMessage(error, fallback = 'Une erreur est survenue. Réessayez.') {
  const status = error?.response?.status;
  const body = error?.response?.data;
  const backend = body?.details?.length ? `${body.message || 'Données invalides'} : ${body.details.join(' ; ')}` : body?.message;
  if (status === 401) return 'Votre session a expiré. Veuillez vous reconnecter.';
  if (status === 403) return 'Vous n’avez pas les droits nécessaires pour effectuer cette action.';
  if (status === 409) return backend || 'Cette donnée existe déjà ou entre en conflit avec une autre.';
  if (status === 422) return backend || 'Les informations envoyées ne sont pas valides.';
  return backend || (error?.request ? 'Le serveur est momentanément injoignable.' : error?.message) || fallback;
}
