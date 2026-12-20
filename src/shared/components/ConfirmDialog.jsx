/** Dialogue de confirmation accessible pour une action destructive. */
export default function ConfirmDialog({ open, title, message, onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div className="confirm-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onCancel()}>
      <section className="confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
        <h2 id="confirm-title">{title}</h2>
        <p>{message}</p>
        <div className="form-actions">
          <button type="button" className="secondary" onClick={onCancel}>Annuler</button>
          <button type="button" className="danger" onClick={onConfirm}>Confirmer</button>
        </div>
      </section>
    </div>
  );
}
