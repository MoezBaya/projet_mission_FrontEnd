// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/modules/chauffeur/application/chauffeurService.js
import { chauffeurApi } from '../infrastructure/chauffeurApi';
import {
  toChauffeur, toPayload, validateChauffeur, emptyChauffeur,
} from '../domain/chauffeur';
import { extractList } from '../../../shared/api/response.js';

export const chauffeurService = {
  async list(page = 0, size = 20) {
    const { data } = await chauffeurApi.list(page, size);
    if (Array.isArray(data)) return { content: data.map(toChauffeur), totalPages: 1, totalElements: data.length };
    return {
      content: (data.content ?? extractList(data, 'chauffeurs')).map(toChauffeur),
      totalPages: data.totalPages ?? 1,
      totalElements: data.totalElements ?? data.content?.length ?? 0,
    };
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

  async marquerDisponible(id) {
    const { data } = await chauffeurApi.markAvailable(id);
    return toChauffeur(data);
  },

  async marquerIndisponible(id) {
    const { data } = await chauffeurApi.markUnavailable(id);
    return toChauffeur(data);
  },

  extrairePermis(file) {
    return chauffeurApi.extractPermit(file).then(({ data }) => data);
  },

  empty: emptyChauffeur,
};
