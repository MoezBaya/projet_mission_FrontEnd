import { useEffect, useRef, useState } from 'react';
import { Camera, CheckCircle2, ScanLine, TriangleAlert } from 'lucide-react';
import Spinner from '../../../shared/components/Spinner.jsx';
import { getErrorMessage } from '../../../shared/utils/errors.js';
import { papierApi } from '../infrastructure/papierApi.js';
import { CHAMPS_LIBELLES } from '../domain/papiers.js';

const TAILLE_MAX = 5 * 1024 * 1024;

/**
 * Photo d'un papier : elle est envoyée au serveur, conservée, puis les
 * informations lues (dates, numéros, montants...) remplissent le formulaire.
 * L'utilisateur vérifie toujours les valeurs avant d'enregistrer.
 */
export default function PapierUploader({ type, label = 'Photographier ou choisir le papier', onResult }) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  async function select(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!/^image\/(jpeg|png)$/.test(file.type)) {
      setError('Format non accepté : JPEG ou PNG uniquement.');
      return;
    }
    if (file.size > TAILLE_MAX) {
      setError('L’image dépasse 5 Mo.');
      return;
    }
    setError('');
    setResult(null);
    setPreview(URL.createObjectURL(file));
    setLoading(true);
    try {
      const data = await papierApi.analyser(type, file);
      setResult(data);
      onResult(data);
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      setLoading(false);
    }
  }

  const confiance = Math.round((result?.confiance ?? 0) * 100);
  const niveau = confiance >= 75 ? 'ok' : confiance > 0 ? 'partiel' : 'vide';

  return (
    <div className="papier-uploader">
      <input ref={inputRef} type="file" accept="image/jpeg,image/png" hidden onChange={select} />
      <button type="button" className="papier-drop" onClick={() => inputRef.current?.click()} disabled={loading}>
        {preview
          ? <img src={preview} alt="Aperçu du papier" />
          : <span className="papier-drop-empty"><Camera size={26} /><strong>{label}</strong><small>JPEG ou PNG, 5 Mo maximum</small></span>}
      </button>

      {loading && <p className="papier-status" role="status"><Spinner /> Lecture du papier en cours…</p>}
      {error && <p className="papier-status papier-status--error" role="alert"><TriangleAlert size={16} /> {error}</p>}

      {result && !loading && (
        <div className={`papier-result papier-result--${niveau}`} role="status">
          <div className="papier-result-head">
            {niveau === 'ok' ? <CheckCircle2 size={18} /> : <ScanLine size={18} />}
            <span>{result.message}</span>
          </div>
          {result.champsExtraits.length > 0 && (
            <>
              <div className="papier-confidence" aria-label={`Confiance ${confiance} %`}><span style={{ width: `${confiance}%` }} /></div>
              <ul className="papier-chips">
                {result.champsExtraits.map((champ) => <li key={champ}>{CHAMPS_LIBELLES[champ] ?? champ}</li>)}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}
