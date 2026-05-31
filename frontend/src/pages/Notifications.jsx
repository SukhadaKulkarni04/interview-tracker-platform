import { useEffect, useState } from 'react';
import notifApi from '../api/notificationApi';
import { useAuth } from '../context/AuthContext';

const typeConfig = {
  DSA_SOLVED:        { icon: '💻', color: '#4f46e5', bg: '#eef2ff' },
  INTERVIEW_ADDED:   { icon: '📋', color: '#0284c7', bg: '#eff6ff' },
  ROUND_SCHEDULED:   { icon: '📅', color: '#9333ea', bg: '#fdf4ff' },
  PREMIUM_ACTIVATED: { icon: '⭐', color: '#d97706', bg: '#fffbeb' },
  DEFAULT:           { icon: '🔔', color: '#64748b', bg: '#f8fafc' },
};

export default function Notifications() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { if (user?.id) loadNotifications(); }, [user]);

  const loadNotifications = async () => {
    setLoading(true);
    try { const res = await notifApi.get(`/api/notifications/${user.id}`); setNotifications(res.data); }
    finally { setLoading(false); }
  };

  const markRead = async (id) => {
    await notifApi.put(`/api/notifications/${id}/read`);
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const markAllRead = async () => {
    await notifApi.put(`/api/notifications/read-all/${user.id}`);
    setNotifications([]);
  };

  if (loading) return (
    <div style={s.loadingPage}>
      <div style={s.spinner} />
    </div>
  );

  return (
    <div style={s.page}>
      <div style={s.pageHeader}>
        <div>
          <h1 style={s.title}>Notifications</h1>
          <p style={s.sub}>{notifications.length} unread</p>
        </div>
        {notifications.length > 0 && (
          <button style={s.markAllBtn} onClick={markAllRead}>✓ Mark all read</button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div style={s.emptyState}>
          <div style={s.emptyIllustration}>
            <span style={{ fontSize: '3rem' }}>🎉</span>
          </div>
          <h3 style={s.emptyTitle}>You're all caught up!</h3>
          <p style={s.emptyDesc}>No unread notifications right now. Keep up the great work!</p>
        </div>
      ) : (
        <div style={s.list}>
          {notifications.map(n => {
            const cfg = typeConfig[n.type] || typeConfig.DEFAULT;
            return (
              <div key={n.id} style={s.item}>
                <div style={{ ...s.iconBox, background: cfg.bg, color: cfg.color }}>
                  <span style={{ fontSize: '1.1rem' }}>{cfg.icon}</span>
                </div>
                <div style={s.content}>
                  <p style={s.message}>{n.message}</p>
                  <span style={s.time}>
                    {new Date(n.createdAt).toLocaleString('en-IN', {
                      day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
                    })}
                  </span>
                </div>
                <button style={s.readBtn} onClick={() => markRead(n.id)} title="Mark as read">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const s = {
  page: { padding: '32px', maxWidth: 700, margin: '0 auto' },
  loadingPage: { display: 'flex', justifyContent: 'center', padding: 80 },
  spinner: { width: 32, height: 32, border: '3px solid #e2e8f0', borderTopColor: '#4f46e5', borderRadius: '50%', animation: 'spin 0.7s linear infinite' },
  pageHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 },
  title: { fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 4 },
  sub: { color: '#64748b', fontSize: '0.875rem' },
  markAllBtn: { background: '#f1f5f9', border: '1.5px solid #e2e8f0', color: '#64748b', padding: '8px 16px', borderRadius: 7, cursor: 'pointer', fontSize: '0.82rem', fontWeight: 600 },
  emptyState: { textAlign: 'center', padding: '80px 20px' },
  emptyIllustration: { width: 80, height: 80, borderRadius: '50%', background: '#f0fdf4', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' },
  emptyTitle: { fontSize: '1.2rem', fontWeight: 700, color: '#0f172a', marginBottom: 8 },
  emptyDesc: { color: '#64748b', fontSize: '0.9rem' },
  list: { display: 'flex', flexDirection: 'column', gap: 8 },
  item: { display: 'flex', alignItems: 'center', gap: 14, background: '#fff', padding: '14px 18px', borderRadius: 12, border: '1px solid #f1f5f9', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', transition: 'box-shadow 180ms' },
  iconBox: { width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  content: { flex: 1 },
  message: { color: '#0f172a', fontSize: '0.875rem', fontWeight: 500, marginBottom: 3, lineHeight: 1.4 },
  time: { color: '#94a3b8', fontSize: '0.75rem' },
  readBtn: { width: 30, height: 30, borderRadius: '50%', background: '#ecfdf5', border: '1.5px solid #a7f3d0', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0, fontWeight: 700, transition: 'all 180ms' },
};
