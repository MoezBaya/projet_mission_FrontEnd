import { useCallback, useEffect, useRef, useState } from 'react';
import { compteurApi } from '../infrastructure/compteurApi.js';
import {
  estKilometragePlausible,
  formaterKilometrage,
  validerFichierCompteur
} from '../domain/compteur.js';
import { getErrorMessage } from '../../../shared/utils/errors.js';
import Spinner from '../../../shared/components/Spinner.jsx';

export default function CompteurUploader({ onExtracted }) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState('');
  const [extracting, setExtracting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  const reset = useCallback(() => {
    if (preview) URL.revokeObjectURL(preview);
    setPreview('');
    setError('');
    setResult(null);
    setSelectedFile(null);
    if (inputRef.current) inputRef.current.value = '';
  }, [preview]);

  const extractFile = useCallback(async (file) => {
    setError('');
    setResult(null);
    setExtracting(true);
    try {
      const data = await compteurApi.extraire(file);
      setResult(data);
      if (
        data.complet &&
        estKilometragePlausible(Number(data.kilometrage))
      ) {
        onExtracted?.(Number(data.kilometrage));
      }
    } catch (errorCaught) {
      setError(getErrorMessage(errorCaught));
    } finally {
      setExtracting(false);
    }
  }, [onExtracted]);

  async function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const validationError = validerFichierCompteur(file);
    if (validationError) {
      setError(validationError);
      setResult(null);
      return;
    }

    if (preview) URL.revokeObjectURL(preview);
    setPreview(URL.createObjectURL(file));
    setSelectedFile(file);
    setError('');
    setResult(null);
    await extractFile(file);
  }

  return (
    <div className="compteur-uploader">
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png"
        onChange={handleFileChange}
        disabled={extracting}
        aria-label="Choisir une image du compteur"
      />

      {preview && (
        <figure className="compteur-uploader__preview">
          <img src={preview} alt="Aperçu du compteur kilométrique" />
          <figcaption>Compteur kilométrique</figcaption>
          <button type="button" className="secondary" onClick={reset} disabled={extracting}>
            Changer l’image
          </button>
        </figure>
      )}

      {extracting && (
        <div role="status">
          <Spinner label="Extraction en cours…" />
        </div>
      )}

      {result?.complet && (
        <div className="success-banner" role="status">
          <p>Kilométrage extrait : <strong>{formaterKilometrage(result.kilometrage)}</strong>{Number(result.confiance) < 1 && ` (confiance : ${Math.round(Number(result.confiance) * 100)}%)`}</p>
          <p className="hint">Vérifiez la valeur dans le champ ci-dessous et corrigez si besoin.</p>
        </div>
      )}

      {result && !result.complet && (
        <div className="warning-banner" role="status">
          <p>{result.message || 'Extraction partielle — saisissez le kilométrage manuellement'}</p>
          <p className="hint">Saisissez le kilométrage manuellement dans le champ ci-dessous.</p>
        </div>
      )}

      {error && (
        <div className="error-banner" role="alert">
          <p>{error}</p>
          {selectedFile && <button type="button" onClick={() => extractFile(selectedFile)}>Réessayer</button>}
          <button type="button" className="secondary" onClick={reset}>Changer l’image</button>
        </div>
      )}
    </div>
  );
}
