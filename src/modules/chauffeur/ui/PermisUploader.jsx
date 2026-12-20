import ImageUploader from '../../../shared/components/ImageUploader.jsx';
import { endpoints } from '../../../shared/api/endpoints.js';

export default function PermisUploader({ onExtracted }) {
  return (
    <section className="uploader-section">
      <h2>OCR du permis</h2>
      <ImageUploader
        extractUrl={`${endpoints.chauffeurs}/permis/extract`}
        onExtracted={onExtracted}
      />
    </section>
  );
}
