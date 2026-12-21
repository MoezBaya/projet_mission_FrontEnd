import { useEffect, useState } from 'react';
import { FileText, ImageOff } from 'lucide-react';
import httpClient from '../api/httpClient.js';
import { endpoints } from '../api/endpoints.js';

/**
 * Miniature d'une photo ou d'un PDF conservé sur le serveur. Les fichiers sont
 * protégés par le jeton de connexion : on les télécharge via le client HTTP
 * authentifié puis on les affiche depuis une URL locale. Les anciens liens
 * http(s) saisis à la main restent des liens ordinaires.
 */
export default function FichierPreview({ nom, label = 'Voir le fichier' }) {
  const [state, setState] = useState({ url: '', type: '', error: false });
  const externe = typeof nom === 'string' && /^https?:\/\//i.test(nom);

  useEffect(() => {
    if (!nom || externe) return undefined;
    let active = true;
    let objectUrl = '';
    httpClient.get(`${endpoints.fichiers}/${encodeURIComponent(nom)}`, { responseType: 'blob' })
      .then(({ data }) => {
        objectUrl = URL.createObjectURL(data);
        if (active) setState({ url: objectUrl, type: data.type, error: false });
      })
      .catch(() => active && setState({ url: '', type: '', error: true }));
    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [nom, externe]);

  if (!nom) return null;
  if (externe) {
    return <a className="fichier-link" href={nom} target="_blank" rel="noreferrer"><FileText size={16} /> {label}</a>;
  }
  if (state.error) {
    return <span className="fichier-missing"><ImageOff size={16} /> Fichier indisponible</span>;
  }
  if (!state.url) {
    return <span className="fichier-thumb fichier-thumb--loading" aria-busy="true" />;
  }
  if (state.type === 'application/pdf') {
    return <a className="fichier-link" href={state.url} target="_blank" rel="noreferrer"><FileText size={16} /> {label} (PDF)</a>;
  }
  return (
    <a className="fichier-thumb" href={state.url} target="_blank" rel="noreferrer" title={label}>
      <img src={state.url} alt={label} />
    </a>
  );
}
