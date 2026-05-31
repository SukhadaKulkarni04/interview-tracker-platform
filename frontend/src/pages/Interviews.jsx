import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../api/axiosInstance';

const STATUSES = ['ALL', 'APPLIED', 'SHORTLISTED', 'INTERVIEW_SCHEDULED', 'OFFERED', 'REJECTED'];

const statusStyle = {
  ALL:                  { bg: '#f1f5f9', color: '#475569' },
  APPLIED:              { bg: '#eff6ff', color: '#2563eb' },
  SHORTLISTED:          { bg: '#f0fdf4', color: '#16a34a' },
  INTERVIEW_SCHEDULED:  { bg: '#fdf4ff', color: '#9333ea' },
  OFFERED:              { bg: '#ecfdf5', color: '#059669' },
  REJECTED:             { bg: '#fef2f2', color: '#dc2626' },
};

export default function Interviews() {
  const [interviews, setInterviews] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ companyName: '', role: '', status: 'APPLIED', appliedDate: '', jobUrl: '', notes: '' });
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const statusParam = searchParams.get('status');
    if (statusParam) setFilter(statusParam);
    loadInterviews();
  }, []);

  const loadInterviews = async () => {
    setLoading(true);
    try { const res = await api.get('/api/interviews'); setInterviews(res.data); }
    finally { setLoading(false); }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    await api.post('/api/interviews', form);
    setForm({ companyName: '', role: '', status: 'APPLIED', appliedDate: '', jobUrl: '', notes: '' });
    setShowForm(false);
    loadInterviews();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this application?')) return;
    await api.delete(`/api/interviews/${id}`);
    loadInterviews();
  };

  const filtered = interviews.filter(i => {
    const matchStatus = filter === 'ALL' || i.status === filter;
    const matchSearch = !search || i.companyName.toLowerCase().includes(search.toLowerCase()) || i.role.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const counts = STATUSES.reduce((acc, s) => {
    acc[s] = s === 'ALL' ? interviews.length : interviews.filter(i => i.status === s).length;
    return acc;
  }, {});

  return (
    <div style={s.page}>
      {/* Header */}
      <div style={s.pageHeader}>
        <div>
          <h1 style={s.title}>Applications</h1>
          <p style={s.sub}>{interviews.length} applications tracked</p>
        </div>
        <button style={s.addBtn} onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ New Application'}
        </button>
      </div>

      {/* Add form */}
      {showForm && (
        <div style={s.formCard}>
          <h3 style={s.formTitle}>New Application</h3>
          <form onSubmit={handleAdd}>
            <div style={s.formGrid}>
              <div style={s.field}>
                <label style={s.label}>Company Name *</label>
                <input style={s.input} placeholder="e.g. Google" value={form.companyName} onChange={e => setForm({ ...form, companyName: e.target.value })} required />
              </div>
              <div style={s.field}>
                <label style={s.label}>Role *</label>
                <input style={s.input} placeholder="e.g. Software Engineer" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} required />
              </div>
              <div style={s.field}>
                <label style={s.label}>Status</label>
                <select style={s.input} value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                  {STATUSES.slice(1).map(s2 => <option key={s2}>{s2}</option>)}
                </select>
              </div>
              <div style={s.field}>
                <label style={s.label}>Applied Date</label>
                <input style={s.input} type="date" value={form.appliedDate} onChange={e => setForm({ ...form, appliedDate: e.target.value })} />
              </div>
              <div style={{ ...s.field, gridColumn: '1 / -1' }}>
                <label style={s.label}>Job URL</label>
                <input style={s.input} placeholder="https://..." value={form.jobUrl} onChange={e => setForm({ ...form, jobUrl: e.target.value })} />
              </div>
              <div style={{ ...s.field, gridColumn: '1 / -1' }}>
                <label style={s.label}>Notes</label>
                <textarea style={s.textarea} placeholder="Any notes about this role..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
              </div>
            </div>
            <button style={s.submitBtn} type="submit">Add Application</button>
          </form>
        </div>
      )}

      {/* Filters & Search */}
      <div style={s.controls}>
        <div style={s.filterRow}>
          {STATUSES.map(st => {
            const active = filter === st;
            const ss = statusStyle[st];
            return (
              <button key={st} onClick={() => setFilter(st)}
                style={{ ...s.filterChip, background: active ? ss.bg : 'transparent', color: active ? ss.color : '#64748b', border: active ? `1.5px solid ${ss.color}40` : '1.5px solid #e2e8f0', fontWeight: active ? 700 : 500 }}>
                {st.replace('_', ' ')}
                <span style={{ ...s.filterCount, background: active ? ss.color + '20' : '#f1f5f9', color: active ? ss.color : '#94a3b8' }}>{counts[st]}</span>
              </button>
            );
          })}
        </div>
        <input style={s.searchInput} placeholder="🔍  Search company or role..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {/* List */}
      {loading ? (
        <div style={s.loadingState}>Loading applications...</div>
      ) : filtered.length === 0 ? (
        <div style={s.emptyState}>
          <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>📭</div>
          <p>No applications found. {filter === 'ALL' && 'Add your first one!'}</p>
        </div>
      ) : (
        <div style={s.list}>
          {filtered.map(i => {
            const ss = statusStyle[i.status] || statusStyle.APPLIED;
            return (
              <div key={i.id} style={s.item}>
                <div style={{ ...s.companyInitial, background: stringToGradient(i.companyName) }}>
                  {i.companyName.charAt(0).toUpperCase()}
                </div>
                <Link to={`/interviews/${i.id}`} style={s.itemMain}>
                  <div style={s.itemTop}>
                    <span style={s.company}>{i.companyName}</span>
                    <span style={{ ...s.statusBadge, background: ss.bg, color: ss.color }}>{i.status.replace(/_/g, ' ')}</span>
                  </div>
                  <div style={s.itemBottom}>
                    <span style={s.role}>{i.role}</span>
                    {i.appliedDate && <span style={s.date}>Applied {i.appliedDate}</span>}
                  </div>
                </Link>
                <button style={s.deleteBtn} onClick={() => handleDelete(i.id)} title="Delete">
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function stringToGradient(str) {
  const gradients = [
    'linear-gradient(135deg,#4f46e5,#7c3aed)',
    'linear-gradient(135deg,#0284c7,#0891b2)',
    'linear-gradient(135deg,#059669,#0d9488)',
    'linear-gradient(135deg,#d97706,#dc2626)',
    'linear-gradient(135deg,#9333ea,#db2777)',
    'linear-gradient(135deg,#0f172a,#334155)',
  ];
  const idx = str.charCodeAt(0) % gradients.length;
  return gradients[idx];
}

const s = {
  page: { padding: '32px', maxWidth: 1000, margin: '0 auto' },
  pageHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 },
  title: { fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 4 },
  sub: { color: '#64748b', fontSize: '0.875rem' },
  addBtn: { background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 8, fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer', boxShadow: '0 2px 8px rgba(79,70,229,0.35)', flexShrink: 0 },

  formCard: { background: '#fff', borderRadius: 14, padding: 24, marginBottom: 24, border: '1px solid #e0e7ff', boxShadow: '0 4px 16px rgba(79,70,229,0.08)' },
  formTitle: { margin: '0 0 20px', fontSize: '1rem', fontWeight: 700, color: '#0f172a' },
  formGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px 16px', marginBottom: 16 },
  field: { display: 'flex', flexDirection: 'column', gap: 5 },
  label: { fontSize: '0.78rem', fontWeight: 600, color: '#374151', textTransform: 'uppercase', letterSpacing: '0.04em' },
  input: { padding: '9px 12px', border: '1.5px solid #e2e8f0', borderRadius: 7, fontSize: '0.875rem', background: '#fafafa', color: '#0f172a', outline: 'none' },
  textarea: { padding: '9px 12px', border: '1.5px solid #e2e8f0', borderRadius: 7, fontSize: '0.875rem', background: '#fafafa', minHeight: 72, resize: 'vertical', outline: 'none', color: '#0f172a' },
  submitBtn: { background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: 8, fontWeight: 700, fontSize: '0.875rem', cursor: 'pointer' },

  controls: { marginBottom: 20 },
  filterRow: { display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 },
  filterChip: { padding: '5px 12px', borderRadius: 99, cursor: 'pointer', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: 6, transition: 'all 180ms' },
  filterCount: { borderRadius: 99, padding: '0px 7px', fontSize: '0.72rem', fontWeight: 700, minWidth: 18, textAlign: 'center' },
  searchInput: { padding: '9px 14px', border: '1.5px solid #e2e8f0', borderRadius: 8, width: '100%', maxWidth: 340, fontSize: '0.875rem', background: '#fff', color: '#0f172a', outline: 'none' },

  loadingState: { textAlign: 'center', padding: '60px 0', color: '#94a3b8' },
  emptyState: { textAlign: 'center', padding: '60px 0', color: '#94a3b8' },

  list: { display: 'flex', flexDirection: 'column', gap: 8 },
  item: { display: 'flex', alignItems: 'center', gap: 14, background: '#fff', borderRadius: 10, border: '1px solid #f1f5f9', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', padding: '14px 16px', transition: 'box-shadow 180ms' },
  companyInitial: { width: 38, height: 38, borderRadius: 9, color: '#fff', fontWeight: 800, fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  itemMain: { flex: 1, textDecoration: 'none', minWidth: 0 },
  itemTop: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 3 },
  itemBottom: { display: 'flex', gap: 12, alignItems: 'center' },
  company: { fontWeight: 700, fontSize: '0.9rem', color: '#0f172a' },
  role: { color: '#64748b', fontSize: '0.8rem' },
  date: { color: '#94a3b8', fontSize: '0.75rem' },
  statusBadge: { padding: '2px 9px', borderRadius: 99, fontSize: '0.7rem', fontWeight: 700, flexShrink: 0 },
  deleteBtn: { background: 'transparent', border: 'none', color: '#cbd5e1', cursor: 'pointer', padding: 6, borderRadius: 6, display: 'flex', transition: 'color 180ms, background 180ms' },
};
