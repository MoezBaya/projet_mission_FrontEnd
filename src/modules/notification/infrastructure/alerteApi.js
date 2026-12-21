import httpClient from '../../../shared/api/httpClient.js';
import { endpoints } from '../../../shared/api/endpoints.js';

export const alerteApi = {
  async lister() {
    const { data } = await httpClient.get(endpoints.alertes);
    return Array.isArray(data) ? data : [];
  },
};
