import { useEffect, useRef, useState } from 'react';
import httpClient from '../api/httpClient.js';
import { getErrorMessage } from '../utils/errors.js';
import Spinner from './Spinner.jsx';

/** Aperçu et extraction OCR génériques pour les documents et compteurs. */
export default function ImageUploader({ onExtracted, extractUrl, accept = 'image/*', maxSize = 5 * 1024 * 1024 }) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);

  const choose = () => inputRef.current?.click();
  const select = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > maxSize) {
      setStatus('Le fichier dépasse la taille maximale autorisée');
      return;
    }
    setPreview(URL.createObjectURL(file));
    setLoading(true);
    setStatus('Extraction en cours…');
    const formData = new FormData();
    formData.append('image', file);
    try {
      const { data } = await httpClient.post(extractUrl, formData);
      onExtracted(data);
      setStatus(data.message || (data.complet ? 'Extraction réussie' : 'Extraction partielle'));
    } catch (error) {
      setStatus(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="image-uploader">
      <input ref={inputRef} type="file" accept={accept} onChange={select} hidden />
      {preview && <img className="image-uploader-preview" src={preview} alt="Aperçu du document" />}
      <button type="button" className="secondary" onClick={choose}>{preview ? 'Changer l’image' : 'Choisir une image'}</button>
      {loading && <Spinner />}
      {status && <p role="status" className={status.toLowerCase().includes('erreur') || status.toLowerCase().includes('échou') ? 'field-error' : ''}>{status}</p>}
    </div>
  );
}
