// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/modules/chauffeur/infrastructure/chauffeurApi.js
import httpClient from '../../../shared/api/httpClient';
import { endpoints } from '../../../shared/api/endpoints.js';

const BASE = endpoints.chauffeurs;

export const chauffeurApi = {
  list:     ()            => httpClient.get(BASE),
  get:      (id)          => httpClient.get(`${BASE}/${id}`),
  create:   (payload)     => httpClient.post(BASE, payload),
  update:   (id, payload) => httpClient.put(`${BASE}/${id}`, payload),
  remove:   (id)          => httpClient.delete(`${BASE}/${id}`),
  toggle:   (id, disponible) => httpClient.patch(`${BASE}/${id}/disponibilite`, { disponible }),
};
