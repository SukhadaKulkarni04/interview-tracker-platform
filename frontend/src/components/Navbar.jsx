import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEffect, useState } from 'react';
import notifApi from '../api/notificationApi';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!user) return;
    const fetchUnread = async () => {
      try {
        const res = await notifApi.get(`/api/notifications/${user.id}`);
        setUnreadCount(res.data.length);
      } catch { /* notification service may be down */ }
    };
    fetchUnread();
    const interval = setInterval(fetchUnread, 30000);
    return () => clearInterval(interval);
  }, [user]);

  const handleLogout = () => { logout(); navigate('/'); };
  const isActive = (path) => location.pathname === path;

  return (
    <nav style={s.nav}>
      <div style={s.inner}>
        {/* Brand */}
        <Link to={user ? '/dashboard' : '/'} style={s.brand}>
          <div style={s.logoBox}>
            <span style={s.logoText}>IT</span>
          </div>
          <span style={s.brandName}>Interview Tracker</span>
        </Link>

        {user ? (
          <div style={s.links}>
            {[
              { to: '/dashboard', label: 'Dashboard' },
              { to: '/interviews', label: 'Applications' },
              { to: '/dsa', label: 'DSA' },
              { to: '/notes', label: 'Notes' },
            ].map(({ to, label }) => (
              <Link key={to} to={to} style={{ ...s.link, ...(isActive(to) ? s.linkActive : {}) }}>
                {label}
                {isActive(to) && <span style={s.activeDot} />}
              </Link>
            ))}

            <Link to="/notifications" style={s.iconBtn}>
              <span style={{ fontSize: '1.1rem' }}>🔔</span>
              {unreadCount > 0 && <span style={s.badge}>{unreadCount}</span>}
            </Link>

            {!user.isPremium && (
              <Link to="/premium" style={s.upgradeBtn}>⭐ Upgrade</Link>
            )}

            <div style={s.userArea}>
              <Link to="/profile" style={s.avatar} title={user.name}>
                {user.name?.charAt(0).toUpperCase()}
              </Link>
              <button onClick={handleLogout} style={s.logoutBtn}>Log out</button>
            </div>
          </div>
        ) : (
          <div style={s.links}>
            <Link to="/login" style={s.link}>Login</Link>
            <Link to="/register" style={s.registerBtn}>Get Started</Link>
          </div>
        )}
      </div>
    </nav>
  );
}

const s = {
  nav: {
    position: 'sticky', top: 0, zIndex: 100,
    background: 'rgba(15,23,42,0.97)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
    boxShadow: '0 1px 0 rgba(255,255,255,0.04)',
  },
  inner: {
    maxWidth: 1200, margin: '0 auto',
    padding: '0 24px', height: 60,
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  },
  brand: { display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' },
  logoBox: {
    width: 32, height: 32, borderRadius: 8,
    background: 'linear-gradient(135deg,#4f46e5,#7c3aed)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 2px 8px rgba(79,70,229,0.5)',
  },
  logoText: { color: '#fff', fontWeight: 800, fontSize: '0.85rem', letterSpacing: '-0.5px' },
  brandName: { color: '#f8fafc', fontWeight: 700, fontSize: '1rem', letterSpacing: '-0.3px' },
  links: { display: 'flex', alignItems: 'center', gap: 4 },
  link: {
    position: 'relative',
    color: '#94a3b8', textDecoration: 'none',
    fontSize: '0.875rem', fontWeight: 500,
    padding: '6px 12px', borderRadius: 6,
    transition: 'color 180ms, background 180ms',
  },
  linkActive: { color: '#e2e8f0', background: 'rgba(255,255,255,0.07)' },
  activeDot: {
    position: 'absolute', bottom: -1, left: '50%', transform: 'translateX(-50%)',
    width: 4, height: 4, borderRadius: '50%',
    background: 'linear-gradient(135deg,#4f46e5,#7c3aed)',
  },
  iconBtn: {
    position: 'relative',
    color: '#94a3b8', padding: '6px 10px', borderRadius: 6,
    display: 'flex', alignItems: 'center',
    transition: 'background 180ms',
    marginLeft: 4,
  },
  badge: {
    position: 'absolute', top: 2, right: 2,
    background: '#ef4444', color: '#fff',
    borderRadius: '50%', width: 16, height: 16,
    fontSize: '0.65rem', fontWeight: 700,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    border: '2px solid #0f172a',
  },
  upgradeBtn: {
    background: 'linear-gradient(135deg,#d97706,#b45309)',
    color: '#fff', padding: '5px 14px',
    borderRadius: 6, fontSize: '0.82rem', fontWeight: 700,
    textDecoration: 'none', marginLeft: 8,
    boxShadow: '0 2px 6px rgba(217,119,6,0.4)',
  },
  userArea: { display: 'flex', alignItems: 'center', gap: 8, marginLeft: 12 },
  avatar: {
    width: 32, height: 32, borderRadius: '50%',
    background: 'linear-gradient(135deg,#4f46e5,#7c3aed)',
    color: '#fff', fontWeight: 700, fontSize: '0.85rem',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    textDecoration: 'none', cursor: 'pointer',
    border: '2px solid rgba(255,255,255,0.1)',
  },
  logoutBtn: {
    background: 'transparent', border: '1px solid rgba(255,255,255,0.12)',
    color: '#64748b', padding: '5px 12px',
    borderRadius: 6, fontSize: '0.8rem', cursor: 'pointer',
    transition: 'all 180ms',
  },
  registerBtn: {
    background: 'linear-gradient(135deg,#4f46e5,#7c3aed)',
    color: '#fff', padding: '7px 16px',
    borderRadius: 8, fontSize: '0.875rem', fontWeight: 600,
    textDecoration: 'none', boxShadow: '0 2px 8px rgba(79,70,229,0.4)',
  },
};
