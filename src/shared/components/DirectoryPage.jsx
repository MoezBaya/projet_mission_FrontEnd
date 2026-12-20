import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './DirectoryPage.css';

/** Shared presentation for feature lists. Data and actions stay in the feature UI. */
export default function DirectoryPage({
  eyebrow, title, description, entityLabel, addTo, addLabel, rows, columns, editTo,
  loading, error, canManage = true, onDelete, filters, searchFields,
  summaryCards = [], emptyTitle, emptyDescription, detailTo,
}) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();
  const visibleRows = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return rows.filter((row) => {
      const matchesSearch = searchFields(row).join(' ').toLocaleLowerCase().includes(query);
      return matchesSearch && (filter === 'all' || filters.matches(row, filter));
    });
  }, [rows, search, searchFields, filter, filters]);

  return <section className="page directory-page">
    <div className="directory-heading">
      <div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lead">{description}</p></div>
      {canManage && <Link className="button directory-add" to={addTo}>{addLabel}</Link>}
    </div>

    {summaryCards.length > 0 && <section className="directory-summary" aria-label="Résumé">
      {summaryCards.map(({ label, value, tone }) => <article className={`directory-summary-card directory-summary-card--${tone}`} key={label}><span>{label}</span><strong>{loading ? '—' : value}</strong></article>)}
    </section>}

    <section className="directory-card" aria-label={title}>
      <div className="directory-toolbar">
        <label className="directory-search"><span aria-hidden="true">⌕</span><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher…" aria-label={`Rechercher ${entityLabel}`} /></label>
        <select className="directory-filter" aria-label={filters.label} value={filter} onChange={(event) => setFilter(event.target.value)}>{filters.options.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}</select>
      </div>
      {error && <p className="directory-error" role="alert">{error}</p>}
      <div className="directory-table-scroll"><table className="directory-table"><thead><tr>{columns.map((column) => <th key={column.key}>{column.label}</th>)}{canManage && <th className="directory-actions-heading">Actions</th>}</tr></thead>
        <tbody>{loading ? <tr><td className="directory-empty" colSpan={columns.length + Number(canManage)}>Chargement…</td></tr> : visibleRows.length === 0 ? <tr><td className="directory-empty" colSpan={columns.length + Number(canManage)}><span aria-hidden="true">♙</span><strong>{emptyTitle}</strong><small>{emptyDescription}</small></td></tr> : visibleRows.map((row) => <tr
          key={row.id}
          className={detailTo ? 'directory-row-clickable' : undefined}
          tabIndex={detailTo ? 0 : undefined}
          onClick={(event) => {
            if (detailTo && !event.target.closest('a, button')) {
              navigate(detailTo(row));
            }
          }}
          onKeyDown={(event) => {
            if (detailTo && (event.key === 'Enter' || event.key === ' ') && event.target === event.currentTarget) {
              event.preventDefault();
              navigate(detailTo(row));
            }
          }}
        >{columns.map((column) => <td key={column.key}>{column.render(row)}</td>)}{canManage && <td className="directory-actions"><Link to={editTo(row)} aria-label={`Modifier ${entityLabel}`}>Modifier</Link><button className="directory-delete" type="button" onClick={() => onDelete(row)}>Supprimer</button></td>}</tr>)}</tbody>
      </table></div>
      <div className="directory-footer">Affichage de {loading ? '—' : visibleRows.length} {entityLabel.toLocaleLowerCase()}(s)</div>
    </section>
  </section>;
}
