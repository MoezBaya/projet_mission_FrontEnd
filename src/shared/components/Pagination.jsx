/** Contrôles de pagination réutilisables. */
export default function Pagination({ page = 0, totalPages = 1, onPageChange }) {
  if (totalPages <= 1) return null;
  return (
    <nav className="pagination" aria-label="Pagination">
      <button type="button" className="secondary" disabled={page === 0} onClick={() => onPageChange(page - 1)}>Précédent</button>
      <span>Page {page + 1} sur {totalPages}</span>
      <button type="button" className="secondary" disabled={page >= totalPages - 1} onClick={() => onPageChange(page + 1)}>Suivant</button>
    </nav>
  );
}
