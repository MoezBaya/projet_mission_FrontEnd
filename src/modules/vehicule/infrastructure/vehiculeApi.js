// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/modules/vehicule/infrastructure/vehiculeApi.js
import httpClient from '../../../shared/api/httpClient.js'
import { endpoints } from '../../../shared/api/endpoints.js'

export const vehiculeApi = {
  list: () => httpClient.get(endpoints.vehicules),
  get: (id) => httpClient.get(`${endpoints.vehicules}/${id}`),
  create: (vehicule) => httpClient.post(endpoints.vehicules, vehicule),
  update: (id, vehicule) => httpClient.put(`${endpoints.vehicules}/${id}`, vehicule),
  remove: (id) => httpClient.delete(`${endpoints.vehicules}/${id}`),
}
