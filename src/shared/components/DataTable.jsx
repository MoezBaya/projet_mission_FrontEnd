import Spinner from './Spinner.jsx';

/** Tableau réutilisable avec chargement et état vide. */
export default function DataTable({ columns, data = [], loading = false, onRowClick }) {
  return (
    <div className="directory-table-scroll">
      <table className="directory-table">
        <thead><tr>{columns.map((column) => <th key={column.key}>{column.label}</th>)}</tr></thead>
        <tbody>
          {loading ? <tr><td className="directory-empty" colSpan={columns.length}><Spinner /></td></tr> :
            data.length === 0 ? <tr><td className="directory-empty" colSpan={columns.length}>Aucune donnée</td></tr> :
              data.map((row) => (
                <tr key={row.id} className={onRowClick ? 'clickable-row' : ''} onClick={() => onRowClick?.(row)}>
                  {columns.map((column) => <td key={column.key}>{column.render(row)}</td>)}
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  );
}
