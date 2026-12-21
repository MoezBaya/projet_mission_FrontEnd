import httpClient from '../../../shared/api/httpClient.js';
import { endpoints } from '../../../shared/api/endpoints.js';

export const papierApi = {
  /** Envoie la photo, la conserve côté serveur et retourne les champs lus. */
  async analyser(type, file) {
    const formData = new FormData();
    formData.append('type', type);
    formData.append('image', file);
    const { data } = await httpClient.post(endpoints.papierAnalyse, formData);
    return data;
  },
};
