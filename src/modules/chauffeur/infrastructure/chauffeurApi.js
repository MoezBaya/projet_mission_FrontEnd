// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/modules/chauffeur/infrastructure/chauffeurApi.js
import httpClient from '../../../shared/api/httpClient';
import { endpoints } from '../../../shared/api/endpoints.js';

const BASE = endpoints.chauffeurs;

export const chauffeurApi = {
  list:     (page = 0, size = 20) => httpClient.get(BASE, { params: { page, size } }),
  get:      (id)          => httpClient.get(`${BASE}/${id}`),
  create:   (payload)     => httpClient.post(BASE, payload),
  update:   (id, payload) => httpClient.put(`${BASE}/${id}`, payload),
  remove:   (id)          => httpClient.delete(`${BASE}/${id}`),
  markAvailable: (id) => httpClient.patch(`${BASE}/${id}/disponible`),
  markUnavailable: (id) => httpClient.patch(`${BASE}/${id}/indisponible`),
  extractPermit: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return httpClient.post(`${BASE}/permis/extract`, formData);
  },
};
