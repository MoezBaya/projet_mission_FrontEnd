/** Extracts list payloads from common API response envelopes. */
export function extractList(payload, resourceName) {
  const candidates = [payload, payload?.data, payload?.content, payload?.items,
    payload?.chauffeurs, payload?.vehicules, payload?.data?.content,
    payload?.data?.items, payload?.data?.chauffeurs, payload?.data?.vehicules];
  const list = candidates.find(Array.isArray);
  if (list) return list;

  throw new TypeError(`La réponse de l’API ${resourceName} n’est pas une liste.`);
}
