import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/api/auth/login', form);
      login(res.data.token, { name: res.data.name, email: res.data.email, id: res.data.id, isPremium: res.data.isPremium });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.page}>
      {/* Left panel */}
      <div style={s.leftPanel}>
        <div style={s.leftContent}>
          <div style={s.leftLogo}>
            <div style={s.logoBox}><span style={s.logoText}>IT</span></div>
            <span style={s.brandName}>Interview Tracker</span>
          </div>
          <h2 style={s.leftTitle}>Track, practice, and land your next role.</h2>
          <p style={s.leftSub}>Join developers who are systematically preparing for interviews.</p>
          <div style={s.leftFeatures}>
            {['📋 Track all your applications','💻 55+ DSA problems','📝 Revision notes','🔔 Smart notifications'].map(f => (
              <div key={f} style={s.leftFeature}>{f}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel - form */}
      <div style={s.rightPanel}>
        <div style={s.formCard}>
          <h2 style={s.formTitle}>Welcome back</h2>
          <p style={s.formSub}>Sign in to your account</p>

          {error && (
            <div style={s.errorBox}>
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={s.form}>
            <div style={s.field}>
              <label style={s.label}>Email address</label>
              <input
                style={s.input}
                type="email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                required
              />
            </div>
            <div style={s.field}>
              <label style={s.label}>Password</label>
              <input
                style={s.input}
                type="password"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                required
              />
            </div>
            <button style={s.submitBtn} type="submit" disabled={loading}>
              {loading ? (
                <span style={s.loadingRow}><span style={s.spinner} />Signing in...</span>
              ) : 'Sign in →'}
            </button>
          </form>

          <p style={s.footer}>
            Don't have an account? <Link to="/register" style={s.link}>Create one free</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

const s = {
  page: { display: 'flex', minHeight: '100vh', fontFamily: "'Inter', sans-serif" },
  leftPanel: {
    flex: 1, background: 'linear-gradient(135deg,#1e1b4b 0%,#312e81 50%,#1e1b4b 100%)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '60px 48px',
    '@media(max-width:768px)': { display: 'none' },
  },
  leftContent: { maxWidth: 400 },
  leftLogo: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 48 },
  logoBox: { width: 36, height: 36, borderRadius: 9, background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(79,70,229,0.5)' },
  logoText: { color: '#fff', fontWeight: 800, fontSize: '0.9rem' },
  brandName: { color: '#e0e7ff', fontWeight: 700, fontSize: '1.1rem' },
  leftTitle: { color: '#e0e7ff', fontSize: '1.8rem', fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 12, lineHeight: 1.3 },
  leftSub: { color: '#a5b4fc', fontSize: '1rem', marginBottom: 36, lineHeight: 1.6 },
  leftFeatures: { display: 'flex', flexDirection: 'column', gap: 12 },
  leftFeature: { color: '#c7d2fe', fontSize: '0.9rem', padding: '10px 16px', background: 'rgba(255,255,255,0.07)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.1)' },

  rightPanel: { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px', background: '#fafafa' },
  formCard: { width: '100%', maxWidth: 400 },
  formTitle: { fontSize: '1.75rem', fontWeight: 800, color: '#0f172a', marginBottom: 6, letterSpacing: '-0.5px' },
  formSub: { color: '#64748b', marginBottom: 28, fontSize: '0.95rem' },
  errorBox: { background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '12px 14px', borderRadius: 8, marginBottom: 20, fontSize: '0.875rem', display: 'flex', gap: 8, alignItems: 'center' },
  form: { display: 'flex', flexDirection: 'column', gap: 18 },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { fontSize: '0.82rem', fontWeight: 600, color: '#374151', letterSpacing: '0.01em' },
  input: {
    padding: '11px 14px', border: '1.5px solid #e2e8f0', borderRadius: 8,
    fontSize: '0.9rem', outline: 'none', background: '#fff', color: '#0f172a',
    transition: 'border-color 180ms',
  },
  submitBtn: {
    marginTop: 4, padding: '12px', borderRadius: 8, border: 'none',
    background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', color: '#fff',
    fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer',
    boxShadow: '0 2px 12px rgba(79,70,229,0.4)',
    transition: 'opacity 180ms',
  },
  loadingRow: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 },
  spinner: {
    width: 14, height: 14, borderRadius: '50%',
    border: '2px solid rgba(255,255,255,0.3)',
    borderTopColor: '#fff',
    animation: 'spin 0.7s linear infinite',
    display: 'inline-block',
  },
  footer: { textAlign: 'center', marginTop: 24, fontSize: '0.875rem', color: '#64748b' },
  link: { color: '#4f46e5', fontWeight: 600 },
};
