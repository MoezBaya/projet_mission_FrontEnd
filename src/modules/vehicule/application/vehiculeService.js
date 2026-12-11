// C:/Users/DELL/Downloads/projet_mission/mission-frontend/src/modules/vehicule/application/vehiculeService.js
import { vehiculeApi } from '../infrastructure/vehiculeApi.js';
import { emptyVehicule, toPayload, toVehicule, validateVehicule } from '../domain/vehicule.js';
import { extractList } from '../../../shared/api/response.js';

export const vehiculeService = {
  async list() { const { data } = await vehiculeApi.list(); return extractList(data, 'véhicules').map(toVehicule); },
  async get(id) { const { data } = await vehiculeApi.get(id); return toVehicule(data); },
  async save(vehicule) {
    const validationErrors = validateVehicule(vehicule);
    if (Object.keys(validationErrors).length) { const error = new Error('Vérifiez les champs indiqués.'); error.validationErrors = validationErrors; throw error; }
    const payload = toPayload(vehicule);
    const { data } = vehicule.id ? await vehiculeApi.update(vehicule.id, payload) : await vehiculeApi.create(payload);
    return toVehicule(data);
  },
  async remove(id) { await vehiculeApi.remove(id); },
  empty: emptyVehicule,
};
