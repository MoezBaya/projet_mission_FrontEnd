import httpClient from '../../../shared/api/httpClient.js';
import { endpoints } from '../../../shared/api/endpoints.js';

export const notificationService = {
  async lister() {
    const { data } = await httpClient.get(endpoints.notifications, { params: { size: 100 } });
    return Array.isArray(data) ? data : (data.content ?? []);
  },
  async nonLues() {
    const { data } = await httpClient.get(`${endpoints.notifications}/non-lues`);
    return Array.isArray(data) ? data : (data.content ?? []);
  },
  async marquerLue(id) {
    await httpClient.patch(`${endpoints.notifications}/${id}/lue`);
  },
  async marquerToutesLues() {
    await httpClient.patch(`${endpoints.notifications}/lues`);
  },
};
