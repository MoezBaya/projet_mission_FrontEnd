import { vehiculeApi } from '../infrastructure/vehiculeApi.js';
import { emptyVehicule, toPayload, toVehicule, validateVehicule } from '../domain/vehicule.js';
import { extractList } from '../../../shared/api/response.js';

export const vehiculeService = {
  async list() { 
    const { data } = await vehiculeApi.list(); 
    return extractList(data, 'véhicules').map(toVehicule); 
  },

  async get(id) { 
    const { data } = 
    await vehiculeApi.get(id); 
    return toVehicule(data); 
  },

  async save(vehicule) {
    const validationErrors = validateVehicule(vehicule);
    if (Object.keys(validationErrors).length) { 
      const error = new Error('Vérifiez les champs indiqués.'); 
      error.validationErrors = validationErrors; 
      throw error; 
    }

    const payload = toPayload(vehicule);
    
    const { data } = vehicule.id ?
                        await vehiculeApi.update(vehicule.id, payload) :
                        await vehiculeApi.create(payload);
    
    return toVehicule(data);
  },

  async remove(id) { 
    await vehiculeApi.remove(id); 
  },

  async changerStatut(id, statut) {
    const { data } = await vehiculeApi.changeStatus(id, statut);
    return toVehicule(data);
  },

  async ajouterDocument(id, document) {
    const { data } = await vehiculeApi.addDocument(id, document);
    return data;
  },

  async supprimerDocument(id, documentId) {
    const { data } = await vehiculeApi.removeDocument(id, documentId);
    return data;
  },

  async ajouterEntretien(id, entretien) {
    const { data } = await vehiculeApi.addMaintenance(id, entretien);
    return data;
  },

  async supprimerEntretien(id, entretienId) {
    const { data } = await vehiculeApi.removeMaintenance(id, entretienId);
    return data;
  },

  async ajouterAccident(id, accident) {
    const { data } = await vehiculeApi.addAccident(id, accident);
    return data;
  },

  async supprimerAccident(id, accidentId) {
    const { data } = await vehiculeApi.removeAccident(id, accidentId);
    return data;
  },
  
  empty: emptyVehicule,
  
};
