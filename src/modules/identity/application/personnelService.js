import { extractList } from '../../../shared/api/response.js';
import { personnelApi } from '../infrastructure/personnelApi.js';
import { emptyPersonnel, toPayload, toPersonnel, validatePersonnel } from '../domain/personnel.js';

export const personnelService = {
  async list() {
    const { data } = await personnelApi.list();
    return extractList(data, 'personnel').map(toPersonnel);
  },
  async get(id) {
    const { data } = await personnelApi.get(id);
    return toPersonnel(data);
  },
  async save(personnel) {
    const errors = validatePersonnel(personnel);
    if (Object.keys(errors).length) {
      const error = new Error('Vérifiez les champs indiqués.');
      error.validationErrors = errors;
      throw error;
    }
    const payload = toPayload(personnel);
    const { data } = personnel.id
      ? await personnelApi.update(personnel.id, payload)
      : await personnelApi.create(payload);
    return toPersonnel(data);
  },
  async remove(id) { await personnelApi.remove(id); },
  empty: emptyPersonnel,
};
