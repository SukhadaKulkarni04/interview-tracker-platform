import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEffect, useState } from 'react';
import notifApi from '../api/notificationApi';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!user) return;

    const fetchUnread = async () => {
      try {
        const res = await notifApi.get(`/api/notifications/${user.id}`);
        setUnreadCount(res.data.length);
      } catch {
        // Notification service may be down — silently ignore
      }
    };

    fetchUnread();
    // Poll for new notifications every 30 seconds
    const interval = setInterval(fetchUnread, 30000);
    return () => clearInterval(interval);
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={styles.nav}>
      <Link to="/dashboard" style={styles.brand}>Interview Tracker</Link>

      {user ? (
        <div style={styles.links}>
          <Link to="/dashboard" style={styles.link}>Dashboard</Link>
          <Link to="/interviews" style={styles.link}>Applications</Link>
          <Link to="/dsa" style={styles.link}>DSA</Link>
          <Link to="/notes" style={styles.link}>Notes</Link>
          <Link to="/notifications" style={styles.link}>
            🔔 {unreadCount > 0 && <span style={styles.badge}>{unreadCount}</span>}
          </Link>
          {!user.isPremium && <Link to="/premium" style={styles.premiumLink}>⭐ Upgrade</Link>}
          <Link to="/profile" style={styles.link}>{user.name}</Link>
          <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
        </div>
      ) : (
        <div style={styles.links}>
          <Link to="/login" style={styles.link}>Login</Link>
          <Link to="/register" style={styles.link}>Register</Link>
        </div>
      )}
    </nav>
  );
}

const styles = {
  nav: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 24px', background: '#1e293b', color: '#fff' },
  brand: { color: '#38bdf8', fontWeight: 'bold', fontSize: '1.2rem', textDecoration: 'none' },
  links: { display: 'flex', alignItems: 'center', gap: '16px' },
  link: { color: '#cbd5e1', textDecoration: 'none', fontSize: '0.9rem' },
  premiumLink: { color: '#fbbf24', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.9rem' },
  badge: { background: '#ef4444', color: '#fff', borderRadius: '50%', padding: '2px 6px', fontSize: '0.75rem', marginLeft: '4px' },
  logoutBtn: { background: 'none', border: '1px solid #475569', color: '#cbd5e1', padding: '4px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem' },
};
