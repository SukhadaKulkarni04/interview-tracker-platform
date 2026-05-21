import { useEffect, useState } from 'react';
import api from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';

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
      setTimeout(() => setSaved(false), 2000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={styles.page}>
      <h1>Profile & Settings</h1>

      <div style={styles.card}>
        <h3 style={styles.sectionTitle}>Account</h3>
        <div style={styles.infoRow}><span style={styles.label}>Name</span><span>{user?.name}</span></div>
        <div style={styles.infoRow}><span style={styles.label}>Email</span><span>{user?.email}</span></div>
        <div style={styles.infoRow}>
          <span style={styles.label}>Plan</span>
          <span style={user?.isPremium ? styles.premium : styles.free}>
            {user?.isPremium ? '⭐ Premium' : 'Free'}
          </span>
        </div>
      </div>

      <div style={styles.card}>
        <h3 style={styles.sectionTitle}>Notification Preferences</h3>
        {!prefs ? <p style={{ color: '#94a3b8' }}>Loading preferences...</p> : (
          <>
            <div style={styles.toggleRow}>
              <div>
                <div style={styles.toggleLabel}>Email Reminders</div>
                <div style={styles.toggleDesc}>Receive daily study reminder emails</div>
                {!user?.isPremium && <div style={styles.premiumNote}>⭐ Premium only</div>}
              </div>
              <label style={styles.switch}>
                <input type="checkbox" checked={prefs.emailReminders} disabled={!user?.isPremium}
                  onChange={e => setPrefs({ ...prefs, emailReminders: e.target.checked })} />
                <span style={{ ...styles.slider, background: prefs.emailReminders && user?.isPremium ? '#38bdf8' : '#d1d5db' }} />
              </label>
            </div>

            <div style={styles.toggleRow}>
              <div>
                <div style={styles.toggleLabel}>Study Reminders</div>
                <div style={styles.toggleDesc}>In-app reminders to practice DSA daily</div>
              </div>
              <label style={styles.switch}>
                <input type="checkbox" checked={prefs.studyReminders}
                  onChange={e => setPrefs({ ...prefs, studyReminders: e.target.checked })} />
                <span style={{ ...styles.slider, background: prefs.studyReminders ? '#38bdf8' : '#d1d5db' }} />
              </label>
            </div>

            <div style={styles.fieldRow}>
              <label style={styles.toggleLabel}>Timezone</label>
              <input style={styles.input} value={prefs.timezone || ''} onChange={e => setPrefs({ ...prefs, timezone: e.target.value })} />
            </div>

            <button style={styles.saveBtn} onClick={handleSave} disabled={saving}>
              {saving ? 'Saving...' : saved ? '✓ Saved!' : 'Save Preferences'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { padding: '32px', maxWidth: '600px', margin: '0 auto', fontFamily: 'sans-serif' },
  card: { background: '#fff', borderRadius: '10px', padding: '24px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' },
  sectionTitle: { marginTop: 0, marginBottom: '20px', fontSize: '1.1rem', color: '#1e293b' },
  infoRow: { display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f1f5f9', color: '#374151' },
  label: { color: '#64748b', fontWeight: '600' },
  premium: { color: '#d97706', fontWeight: 'bold' },
  free: { color: '#64748b' },
  toggleRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid #f1f5f9' },
  toggleLabel: { fontWeight: '600', color: '#1e293b', marginBottom: '2px' },
  toggleDesc: { color: '#64748b', fontSize: '0.85rem' },
  premiumNote: { color: '#fbbf24', fontSize: '0.75rem', marginTop: '2px' },
  switch: { position: 'relative', display: 'inline-block', width: '44px', height: '24px', cursor: 'pointer' },
  slider: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderRadius: '24px', transition: '0.2s' },
  fieldRow: { padding: '14px 0', display: 'flex', flexDirection: 'column', gap: '6px' },
  input: { padding: '8px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '0.95rem', maxWidth: '260px' },
  saveBtn: { marginTop: '16px', background: '#38bdf8', color: '#0f172a', border: 'none', padding: '10px 24px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' },
};
