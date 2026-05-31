import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/api/auth/register', form);
      login(res.data.token, { name: res.data.name, email: res.data.email, id: res.data.id, isPremium: res.data.isPremium });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.');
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
          <h2 style={s.leftTitle}>Your job search, organized.</h2>
          <p style={s.leftSub}>Create your free account and start tracking your interview journey today.</p>
          <div style={s.statsRow}>
            <div style={s.statBox}><span style={s.statNum}>55+</span><span style={s.statLabel}>DSA Problems</span></div>
            <div style={s.statBox}><span style={s.statNum}>Free</span><span style={s.statLabel}>To Start</span></div>
            <div style={s.statBox}><span style={s.statNum}>∞</span><span style={s.statLabel}>Applications</span></div>
          </div>
        </div>
      </div>

      {/* Right panel - form */}
      <div style={s.rightPanel}>
        <div style={s.formCard}>
          <h2 style={s.formTitle}>Create your account</h2>
          <p style={s.formSub}>Free forever — no credit card required</p>

          {error && (
            <div style={s.errorBox}><span>⚠️</span> {error}</div>
          )}

          <form onSubmit={handleSubmit} style={s.form}>
            <div style={s.field}>
              <label style={s.label}>Full Name</label>
              <input style={s.input} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Jane Doe" required />
            </div>
            <div style={s.field}>
              <label style={s.label}>Email address</label>
              <input style={s.input} type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" required />
            </div>
            <div style={s.field}>
              <label style={s.label}>Password</label>
              <input style={s.input} type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Min. 6 characters" required />
            </div>
            <button style={s.submitBtn} type="submit" disabled={loading}>
              {loading ? 'Creating account...' : 'Create free account →'}
            </button>
          </form>

          <p style={s.terms}>
            By signing up, you agree to our Terms of Service.
          </p>
          <p style={s.footer}>
            Already have an account? <Link to="/login" style={s.link}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

const s = {
  page: { display: 'flex', minHeight: '100vh', fontFamily: "'Inter', sans-serif" },
  leftPanel: { flex: 1, background: 'linear-gradient(135deg,#0f0a1e 0%,#1e1b4b 60%,#2d1f6e 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 48px' },
  leftContent: { maxWidth: 380 },
  leftLogo: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 48 },
  logoBox: { width: 36, height: 36, borderRadius: 9, background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(79,70,229,0.5)' },
  logoText: { color: '#fff', fontWeight: 800, fontSize: '0.9rem' },
  brandName: { color: '#e0e7ff', fontWeight: 700, fontSize: '1.1rem' },
  leftTitle: { color: '#e0e7ff', fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 14, lineHeight: 1.2 },
  leftSub: { color: '#a5b4fc', fontSize: '1rem', marginBottom: 40, lineHeight: 1.6 },
  statsRow: { display: 'flex', gap: 12 },
  statBox: { flex: 1, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, padding: '14px 12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 },
  statNum: { color: '#818cf8', fontSize: '1.4rem', fontWeight: 800 },
  statLabel: { color: '#a5b4fc', fontSize: '0.72rem', textAlign: 'center' },

  rightPanel: { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px', background: '#fafafa' },
  formCard: { width: '100%', maxWidth: 400 },
  formTitle: { fontSize: '1.75rem', fontWeight: 800, color: '#0f172a', marginBottom: 6, letterSpacing: '-0.5px' },
  formSub: { color: '#64748b', marginBottom: 28, fontSize: '0.9rem' },
  errorBox: { background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '12px 14px', borderRadius: 8, marginBottom: 20, fontSize: '0.875rem', display: 'flex', gap: 8 },
  form: { display: 'flex', flexDirection: 'column', gap: 16 },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { fontSize: '0.82rem', fontWeight: 600, color: '#374151' },
  input: { padding: '11px 14px', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: '0.9rem', outline: 'none', background: '#fff', color: '#0f172a' },
  submitBtn: { marginTop: 4, padding: '12px', borderRadius: 8, border: 'none', background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', color: '#fff', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', boxShadow: '0 2px 12px rgba(79,70,229,0.4)' },
  terms: { marginTop: 16, fontSize: '0.75rem', color: '#94a3b8', textAlign: 'center' },
  footer: { textAlign: 'center', marginTop: 10, fontSize: '0.875rem', color: '#64748b' },
  link: { color: '#4f46e5', fontWeight: 600 },
};
