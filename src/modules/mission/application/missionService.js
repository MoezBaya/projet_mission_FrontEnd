import httpClient from '../../../shared/api/httpClient.js';
import { endpoints } from '../../../shared/api/endpoints.js';
import { toPayload, validateMission } from '../domain/mission.js';

export const missionService = {
  async lister(page = 0, size = 20, filters = {}) {
    const { data } = await httpClient.get(endpoints.missions, { params: { page, size, ...filters } });
    return Array.isArray(data) ? { content: data, totalPages: 1, totalElements: data.length } : data;
  },
  async trouver(id) {
    const { data } = await httpClient.get(`${endpoints.missions}/${id}`);
    return data;
  },
  async sauvegarder(mission) {
    const errors = validateMission(mission);
    if (Object.keys(errors).length) {
      const error = new Error('Vérifiez les champs indiqués.');
      error.validationErrors = errors;
      throw error;
    }
    const payload = toPayload(mission);
    const { data } = mission.id
      ? await httpClient.put(`${endpoints.missions}/${mission.id}`, payload)
      : await httpClient.post(endpoints.missions, payload);
    return data;
  },
  async supprimer(id) {
    await httpClient.delete(`${endpoints.missions}/${id}`);
  },
  async changerStatut(id, statut) {
    const { data } = await httpClient.patch(`${endpoints.missions}/${id}/statut`, { statut });
    return data;
  },
};
