import { useEffect, useState } from 'react';
import Badge from '../../../shared/components/Badge.jsx';
import { getErrorMessage } from '../../../shared/utils/errors.js';
import { notificationService } from '../application/notificationService.js';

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

  const visible = filter === 'unread' ? notifications.filter((item) => !item.lue) : notifications;
  return (
    <section className="page">
      <div className="directory-heading"><div><p className="eyebrow">ACTIVITÉ</p><h1>Notifications</h1></div><button type="button" onClick={markAll}>Tout marquer comme lu</button></div>
      {error && <p className="error-banner" role="alert">{error}</p>}
      <div className="directory-toolbar"><select className="directory-filter" value={filter} onChange={(event) => setFilter(event.target.value)}><option value="all">Toutes</option><option value="unread">Non lues</option></select></div>
      <div className="notification-list">
        {visible.length === 0 ? <p className="directory-empty">Aucune notification</p> : visible.map((item) => (
          <article className={`notification-item${item.lue ? '' : ' notification-item--unread'}`} key={item.id}>
            <div><Badge variant={item.lue ? 'neutral' : 'info'}>{item.type}</Badge><p>{item.message}</p><small>{item.date ? new Date(item.date).toLocaleString('fr-FR') : ''}</small></div>
            {!item.lue && <button type="button" className="secondary" onClick={() => markRead(item.id)}>Marquer comme lue</button>}
          </article>
        ))}
      </div>
    </section>
  );
}
