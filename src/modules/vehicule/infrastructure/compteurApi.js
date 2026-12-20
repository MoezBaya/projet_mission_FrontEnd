import httpClient from '../../../shared/api/httpClient.js';
import { endpoints } from '../../../shared/api/endpoints.js';

export const compteurApi = {
  async extraire(file) {
    const formData = new FormData();
    formData.append('image', file);
    const { data } = await httpClient.post(endpoints.compteurExtract, formData);
    return data;
  }
};
