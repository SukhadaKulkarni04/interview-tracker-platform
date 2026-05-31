import { useEffect, useState } from 'react';
import api from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function Profile() {
  const { user } = useAuth();
  const [prefs, setPrefs] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api.get('/api/preferences').then(res => setPrefs(res.data)).catch(() => {});
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.put('/api/preferences', {
        emailReminders: prefs.emailReminders,
        studyReminders: prefs.studyReminders,
        timezone: prefs.timezone,
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } finally { setSaving(false); }
  };

  return (
    <div style={s.page}>
      <div style={s.pageHeader}>
        <h1 style={s.title}>Profile & Settings</h1>
        <p style={s.sub}>Manage your account and notification preferences</p>
      </div>

      {/* Account card */}
      <div style={s.card}>
        <div style={s.avatar}>
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <h2 style={s.name}>{user?.name}</h2>
        <p style={s.email}>{user?.email}</p>
        <div style={user?.isPremium ? s.premiumBadge : s.freeBadge}>
          {user?.isPremium ? '⭐ Premium Member' : '🆓 Free Plan'}
        </div>
        {!user?.isPremium && (
          <Link to="/premium" style={s.upgradeLink}>Upgrade to Premium →</Link>
        )}
      </div>

      {/* Preferences card */}
      <div style={s.settingsCard}>
        <h3 style={s.cardTitle}>Notification Preferences</h3>
        <p style={s.cardSub}>Control how and when you receive reminders</p>

        {!prefs ? (
          <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Loading preferences...</p>
        ) : (
          <>
            <div style={s.toggleList}>
              {/* Email reminders */}
              <div style={s.toggleRow}>
                <div style={s.toggleInfo}>
                  <div style={s.toggleIcon}>📧</div>
                  <div>
                    <div style={s.toggleLabel}>Email Reminders</div>
                    <div style={s.toggleDesc}>Daily study reminder emails to your inbox</div>
                    {!user?.isPremium && (
                      <Link to="/premium" style={s.premiumNote}>⭐ Upgrade to enable</Link>
                    )}
                  </div>
                </div>
                <div style={s.toggleWrap}>
                  <input
                    type="checkbox"
                    id="emailToggle"
                    checked={prefs.emailReminders}
                    disabled={!user?.isPremium}
                    onChange={e => setPrefs({ ...prefs, emailReminders: e.target.checked })}
                    style={{ display: 'none' }}
                  />
                  <label htmlFor="emailToggle" style={{
                    ...s.toggle,
                    background: prefs.emailReminders && user?.isPremium ? '#4f46e5' : '#e2e8f0',
                    cursor: user?.isPremium ? 'pointer' : 'not-allowed',
                    opacity: user?.isPremium ? 1 : 0.5,
                  }}>
                    <span style={{
                      ...s.toggleDot,
                      transform: prefs.emailReminders && user?.isPremium ? 'translateX(20px)' : 'translateX(0)',
                    }} />
                  </label>
                </div>
              </div>

              {/* Study reminders */}
              <div style={s.toggleRow}>
                <div style={s.toggleInfo}>
                  <div style={s.toggleIcon}>🔔</div>
                  <div>
                    <div style={s.toggleLabel}>Study Reminders</div>
                    <div style={s.toggleDesc}>In-app reminders to keep your DSA streak alive</div>
                  </div>
                </div>
                <div style={s.toggleWrap}>
                  <input
                    type="checkbox"
                    id="studyToggle"
                    checked={prefs.studyReminders}
                    onChange={e => setPrefs({ ...prefs, studyReminders: e.target.checked })}
                    style={{ display: 'none' }}
                  />
                  <label htmlFor="studyToggle" style={{
                    ...s.toggle,
                    background: prefs.studyReminders ? '#4f46e5' : '#e2e8f0',
                    cursor: 'pointer',
                  }}>
                    <span style={{
                      ...s.toggleDot,
                      transform: prefs.studyReminders ? 'translateX(20px)' : 'translateX(0)',
                    }} />
                  </label>
                </div>
              </div>
            </div>

            {/* Timezone */}
            <div style={s.field}>
              <label style={s.label}>Timezone</label>
              <input
                style={s.input}
                value={prefs.timezone || ''}
                placeholder="e.g. Asia/Kolkata"
                onChange={e => setPrefs({ ...prefs, timezone: e.target.value })}
              />
            </div>

            <button
              style={{ ...s.saveBtn, ...(saved ? s.saveBtnSuccess : {}) }}
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? 'Saving...' : saved ? '✓ Preferences saved!' : 'Save Preferences'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

const s = {
  page: { padding: '32px', maxWidth: 600, margin: '0 auto' },
  pageHeader: { marginBottom: 28 },
  title: { fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 4 },
  sub: { color: '#64748b', fontSize: '0.875rem' },

  card: { background: '#fff', borderRadius: 16, padding: '32px 28px', marginBottom: 20, border: '1px solid #f1f5f9', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', textAlign: 'center' },
  avatar: { width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', color: '#fff', fontWeight: 800, fontSize: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' },
  name: { fontSize: '1.3rem', fontWeight: 800, letterSpacing: '-0.3px', marginBottom: 4 },
  email: { color: '#64748b', fontSize: '0.875rem', marginBottom: 16 },
  premiumBadge: { display: 'inline-block', background: 'linear-gradient(135deg,#fef3c7,#fde68a)', color: '#92400e', padding: '5px 14px', borderRadius: 99, fontSize: '0.82rem', fontWeight: 700, border: '1px solid #fcd34d' },
  freeBadge: { display: 'inline-block', background: '#f1f5f9', color: '#64748b', padding: '5px 14px', borderRadius: 99, fontSize: '0.82rem', fontWeight: 600 },
  upgradeLink: { display: 'block', marginTop: 12, color: '#4f46e5', fontSize: '0.875rem', fontWeight: 600, textDecoration: 'none' },

  settingsCard: { background: '#fff', borderRadius: 16, padding: '28px', border: '1px solid #f1f5f9', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' },
  cardTitle: { fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', marginBottom: 4 },
  cardSub: { color: '#94a3b8', fontSize: '0.82rem', marginBottom: 24 },

  toggleList: { display: 'flex', flexDirection: 'column', marginBottom: 24 },
  toggleRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid #f1f5f9', gap: 12 },
  toggleInfo: { display: 'flex', alignItems: 'flex-start', gap: 12, flex: 1 },
  toggleIcon: { width: 36, height: 36, borderRadius: 8, background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0 },
  toggleLabel: { fontWeight: 600, color: '#0f172a', fontSize: '0.9rem', marginBottom: 2 },
  toggleDesc: { color: '#64748b', fontSize: '0.78rem', lineHeight: 1.4 },
  premiumNote: { color: '#d97706', fontSize: '0.72rem', fontWeight: 600, textDecoration: 'none' },
  toggleWrap: {},
  toggle: { display: 'block', width: 44, height: 24, borderRadius: 99, position: 'relative', transition: 'background 200ms', flexShrink: 0 },
  toggleDot: { position: 'absolute', top: 2, left: 2, width: 20, height: 20, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,0.15)', transition: 'transform 200ms ease' },

  field: { marginBottom: 20 },
  label: { display: 'block', fontSize: '0.72rem', fontWeight: 700, color: '#374151', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 6 },
  input: { padding: '9px 12px', border: '1.5px solid #e2e8f0', borderRadius: 7, fontSize: '0.875rem', background: '#fafafa', color: '#0f172a', outline: 'none', width: 260 },

  saveBtn: { background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: 8, fontWeight: 700, cursor: 'pointer', fontSize: '0.875rem', boxShadow: '0 2px 8px rgba(79,70,229,0.3)', transition: 'background 200ms' },
  saveBtnSuccess: { background: 'linear-gradient(135deg,#059669,#0d9488)', boxShadow: '0 2px 8px rgba(5,150,105,0.3)' },
};
