import httpClient from '../../../shared/api/httpClient.js';
import { endpoints } from '../../../shared/api/endpoints.js';

const BASE = endpoints.personnel;

export const personnelApi = {
  list: () => httpClient.get(BASE),
  get: (id) => httpClient.get(`${BASE}/${id}`),
  create: (payload) => httpClient.post(BASE, payload),
  update: (id, payload) => httpClient.put(`${BASE}/${id}`, payload),
  remove: (id) => httpClient.delete(`${BASE}/${id}`),
};
