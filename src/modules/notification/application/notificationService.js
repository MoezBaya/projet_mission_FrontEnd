import httpClient from '../../../shared/api/httpClient.js';
import { endpoints } from '../../../shared/api/endpoints.js';

export const notificationService = {
  async lister() {
    const { data } = await httpClient.get(endpoints.notifications);
    return Array.isArray(data) ? data : (data.content ?? []);
  },
  async nonLues() {
    // Le backend expose la collection globale ; le sous-chemin /non-lues
    // n'est pas disponible sur toutes les versions de l'API.
    const { data } = await httpClient.get(endpoints.notifications);
    const items = Array.isArray(data) ? data : (data.content ?? []);
    return items.filter((item) => !(item.lue ?? item.lu ?? item.read));
  },
  async marquerLue(id) {
    await httpClient.patch(`${endpoints.notifications}/${id}/lue`);
  },
  async marquerToutesLues() {
    await httpClient.patch(`${endpoints.notifications}/lues`);
  },
};
