// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/modules/chauffeur/application/chauffeurService.js
import { chauffeurApi } from '../infrastructure/chauffeurApi';
import {
  toChauffeur, toPayload, validateChauffeur, emptyChauffeur,
} from '../domain/chauffeur';
import { extractList } from '../../../shared/api/response.js';

export const chauffeurService = {
  async list() {
    const { data } = await chauffeurApi.list();
    return extractList(data, 'chauffeurs').map(toChauffeur);
  },

  async get(id) {
    const { data } = await chauffeurApi.get(id);
    return toChauffeur(data);
  },

  /** Crée ou met à jour selon la présence d'un id. Lève une ValidationError si invalide. */
  async save(chauffeur) {
    const errors = validateChauffeur(chauffeur);
    if (Object.keys(errors).length > 0) {
      const err = new Error('Validation échouée');
      err.validationErrors = errors;
      throw err;
    }
    const payload = toPayload(chauffeur);
    const { data } = chauffeur.id
      ? await chauffeurApi.update(chauffeur.id, payload)
      : await chauffeurApi.create(payload);
    return toChauffeur(data);
  },

  async remove(id) {
    await chauffeurApi.remove(id);
  },

  empty: emptyChauffeur,
};
