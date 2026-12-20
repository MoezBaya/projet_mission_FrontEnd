/** Badge coloré utilisé pour les statuts et alertes. */
export default function Badge({ variant = 'neutral', children }) {
  return <span className={`badge badge--${variant}`}>{children}</span>;
}
