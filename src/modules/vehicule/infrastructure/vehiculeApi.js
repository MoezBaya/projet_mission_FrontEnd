import httpClient from '../../../shared/api/httpClient.js'
import { endpoints } from '../../../shared/api/endpoints.js'

export const vehiculeApi = {

  list: () => httpClient.get(endpoints.vehicules),
  
  get: (id) => httpClient.get(`${endpoints.vehicules}/${id}`),
  
  create: (vehicule) => httpClient.post(endpoints.vehicules, vehicule),
  
  update: (id, vehicule) => httpClient.put(`${endpoints.vehicules}/${id}`, vehicule),
  
  remove: (id) => httpClient.delete(`${endpoints.vehicules}/${id}`),

  changeStatus: (id, statut) => httpClient.patch(`${endpoints.vehicules}/${id}/statut`, { statut }),

  addDocument: (id, payload) => httpClient.post(`${endpoints.vehicules}/${id}/documents`, payload),
  removeDocument: (id, documentId) => httpClient.delete(`${endpoints.vehicules}/${id}/documents/${documentId}`),
  addMaintenance: (id, payload) => httpClient.post(`${endpoints.vehicules}/${id}/entretiens`, payload),
  removeMaintenance: (id, maintenanceId) => httpClient.delete(`${endpoints.vehicules}/${id}/entretiens/${maintenanceId}`),
  addAccident: (id, payload) => httpClient.post(`${endpoints.vehicules}/${id}/accidents`, payload),
  removeAccident: (id, accidentId) => httpClient.delete(`${endpoints.vehicules}/${id}/accidents/${accidentId}`),

}
