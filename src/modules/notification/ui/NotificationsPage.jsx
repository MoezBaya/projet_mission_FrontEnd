import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, CheckCheck } from 'lucide-react';
import Badge from '../../../shared/components/Badge.jsx';
import { getErrorMessage } from '../../../shared/utils/errors.js';
import { notificationService } from '../application/notificationService.js';
import { GRAVITES } from '../../vehicule/domain/papiers.js';
import AlertesPanel from './AlertesPanel.jsx';

const VARIANTS = { CRITIQUE: 'danger', URGENT: 'danger', ATTENTION: 'warning', INFO: 'info' };

function cible(item) {
  if (item.referenceType === 'VEHICULE' && item.referenceId != null) return `/vehicules/${item.referenceId}`;
  if (item.referenceType === 'CHAUFFEUR') return '/chauffeurs';
  return null;
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState('');

  async function load() {
    try {
      setNotifications(await notificationService.lister());
    } catch (e) {
      setError(getErrorMessage(e));
    }
  }
  useEffect(() => { load(); }, []);

  async function markRead(id) {
    try {
      await notificationService.marquerLue(id);
      setNotifications((items) => items.map((item) => item.id === id ? { ...item, lue: true } : item));
    } catch (e) {
      setError(getErrorMessage(e));
    }
  }

  async function markAll() {
    try {
      await notificationService.marquerToutesLues();
      setNotifications((items) => items.map((item) => ({ ...item, lue: true })));
    } catch (e) {
      setError(getErrorMessage(e));
    }
  }

  const visible = useMemo(() => {
    if (filter === 'unread') return notifications.filter((item) => !item.lue);
    if (filter === 'urgent') return notifications.filter((item) => ['CRITIQUE', 'URGENT'].includes(item.gravite));
    return notifications;
  }, [notifications, filter]);

  return (
    <section className="page">
      <div className="directory-heading">
        <div><p className="eyebrow">ACTIVITÉ</p><h1>Notifications</h1></div>
        <button type="button" onClick={markAll}><CheckCheck size={16} /> Tout marquer comme lu</button>
      </div>
      {error && <p className="error-banner" role="alert">{error}</p>}

      <AlertesPanel limit={4} title="Échéances à surveiller" />

      <div className="directory-toolbar">
        <select className="directory-filter" value={filter} onChange={(event) => setFilter(event.target.value)}>
          <option value="all">Toutes</option>
          <option value="unread">Non lues</option>
          <option value="urgent">Urgentes et critiques</option>
        </select>
      </div>
      <div className="notification-list">
        {visible.length === 0 ? <p className="directory-empty">Aucune notification</p> : visible.map((item) => {
          const lien = cible(item);
          return (
            <article className={`notification-item notification-item--${(item.gravite || 'INFO').toLowerCase()}${item.lue ? '' : ' notification-item--unread'}`} key={item.id}>
              <span className="notification-item-icon"><Bell size={18} /></span>
              <div>
                <Badge variant={item.lue ? 'neutral' : (VARIANTS[item.gravite] || 'info')}>{GRAVITES[item.gravite]?.label || 'Information'}</Badge>
                <p>{item.message}</p>
                <small>{item.dateCreation ? new Date(item.dateCreation).toLocaleString('fr-FR') : ''}</small>
              </div>
              <div className="notification-item-actions">
                {lien && <Link className="button secondary" to={lien} onClick={() => !item.lue && markRead(item.id)}>Ouvrir</Link>}
                {!item.lue && <button type="button" className="secondary" onClick={() => markRead(item.id)}>Marquer comme lue</button>}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
