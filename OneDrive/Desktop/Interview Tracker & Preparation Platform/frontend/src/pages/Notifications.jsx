import { useEffect, useState } from 'react';
import notifApi from '../api/notificationApi';
import { useAuth } from '../context/AuthContext';

const typeIcon = { DSA_SOLVED: '💻', INTERVIEW_ADDED: '📋', ROUND_SCHEDULED: '📅', PREMIUM_ACTIVATED: '⭐', DEFAULT: '🔔' };

export default function Notifications() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) loadNotifications();
  }, [user]);

  const loadNotifications = async () => {
    setLoading(true);
    try {
      const res = await notifApi.get(`/api/notifications/${user.id}`);
      setNotifications(res.data);
    } finally {
      setLoading(false);
    }
  };

  const markRead = async (id) => {
    await notifApi.put(`/api/notifications/${id}/read`);
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const markAllRead = async () => {
    await notifApi.put(`/api/notifications/read-all/${user.id}`);
    setNotifications([]);
  };

  if (loading) return <div style={styles.loading}>Loading notifications...</div>;

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1>Notifications</h1>
        {notifications.length > 0 && (
          <button style={styles.markAllBtn} onClick={markAllRead}>Mark all as read</button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div style={styles.empty}>
          <div style={{ fontSize: '3rem' }}>🎉</div>
          <p>You're all caught up! No unread notifications.</p>
        </div>
      ) : (
        <div style={styles.list}>
          {notifications.map(n => (
            <div key={n.id} style={styles.item}>
              <div style={styles.icon}>{typeIcon[n.type] || typeIcon.DEFAULT}</div>
              <div style={styles.content}>
                <p style={styles.message}>{n.message}</p>
                <span style={styles.time}>{new Date(n.createdAt).toLocaleString()}</span>
              </div>
              <button style={styles.readBtn} onClick={() => markRead(n.id)}>✓</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { padding: '32px', maxWidth: '700px', margin: '0 auto', fontFamily: 'sans-serif' },
  loading: { padding: '60px', textAlign: 'center', color: '#64748b' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
  markAllBtn: { background: 'none', border: '1px solid #d1d5db', color: '#64748b', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem' },
  list: { display: 'flex', flexDirection: 'column', gap: '10px' },
  item: { display: 'flex', alignItems: 'flex-start', gap: '14px', background: '#fff', padding: '16px 20px', borderRadius: '10px', boxShadow: '0 1px 4px rgba(0,0,0,0.07)' },
  icon: { fontSize: '1.4rem', marginTop: '2px' },
  content: { flex: 1 },
  message: { margin: '0 0 4px', color: '#1e293b', fontSize: '0.95rem' },
  time: { color: '#94a3b8', fontSize: '0.8rem' },
  readBtn: { background: '#dcfce7', color: '#16a34a', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', fontWeight: 'bold', flexShrink: 0 },
  empty: { textAlign: 'center', color: '#94a3b8', padding: '60px 0' },
};
