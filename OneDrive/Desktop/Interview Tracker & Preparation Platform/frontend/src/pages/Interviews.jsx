import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../api/axiosInstance';

const STATUSES = ['ALL', 'APPLIED', 'SHORTLISTED', 'INTERVIEW_SCHEDULED', 'OFFERED', 'REJECTED'];
const statusColor = (s) => ({ APPLIED: '#94a3b8', SHORTLISTED: '#60a5fa', INTERVIEW_SCHEDULED: '#a78bfa', OFFERED: '#34d399', REJECTED: '#f87171' }[s] || '#94a3b8');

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
    try {
      const res = await api.get('/api/interviews');
      setInterviews(res.data);
    } finally {
      setLoading(false);
    }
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

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1>Applications</h1>
        <button style={styles.addBtn} onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add Application'}
        </button>
      </div>

      {showForm && (
        <form style={styles.form} onSubmit={handleAdd}>
          <h3 style={{ marginTop: 0 }}>New Application</h3>
          <div style={styles.formGrid}>
            <input style={styles.input} placeholder="Company Name *" value={form.companyName} onChange={e => setForm({ ...form, companyName: e.target.value })} required />
            <input style={styles.input} placeholder="Role *" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} required />
            <select style={styles.input} value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
              {STATUSES.slice(1).map(s => <option key={s}>{s}</option>)}
            </select>
            <input style={styles.input} type="date" value={form.appliedDate} onChange={e => setForm({ ...form, appliedDate: e.target.value })} />
            <input style={styles.input} placeholder="Job URL" value={form.jobUrl} onChange={e => setForm({ ...form, jobUrl: e.target.value })} />
          </div>
          <textarea style={styles.textarea} placeholder="Notes" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
          <button style={styles.submitBtn} type="submit">Add Application</button>
        </form>
      )}

      <div style={styles.controls}>
        <div style={styles.filterRow}>
          {STATUSES.map(s => (
            <button key={s} style={{ ...styles.filterBtn, background: filter === s ? '#38bdf8' : '#e2e8f0', color: filter === s ? '#fff' : '#374151' }}
              onClick={() => setFilter(s)}>{s}</button>
          ))}
        </div>
        <input style={styles.searchInput} placeholder="Search company or role..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {loading ? <p style={styles.empty}>Loading...</p> : filtered.length === 0 ? (
        <p style={styles.empty}>No applications found.</p>
      ) : (
        <div style={styles.list}>
          {filtered.map(i => (
            <div key={i.id} style={styles.item}>
              <Link to={`/interviews/${i.id}`} style={styles.itemMain}>
                <span style={styles.company}>{i.companyName}</span>
                <span style={styles.role}>{i.role}</span>
                {i.appliedDate && <span style={styles.date}>Applied: {i.appliedDate}</span>}
                <span style={{ ...styles.badge, background: statusColor(i.status) }}>{i.status}</span>
              </Link>
              <button style={styles.deleteBtn} onClick={() => handleDelete(i.id)}>🗑</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { padding: '32px', maxWidth: '1000px', margin: '0 auto', fontFamily: 'sans-serif' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
  addBtn: { background: '#38bdf8', color: '#0f172a', border: 'none', padding: '10px 20px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' },
  form: { background: '#fff', padding: '24px', borderRadius: '10px', marginBottom: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  formGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '12px' },
  input: { padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '0.95rem', width: '100%', boxSizing: 'border-box' },
  textarea: { width: '100%', padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '0.95rem', minHeight: '80px', marginBottom: '12px', boxSizing: 'border-box' },
  submitBtn: { background: '#34d399', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' },
  controls: { marginBottom: '20px' },
  filterRow: { display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' },
  filterBtn: { border: 'none', padding: '6px 14px', borderRadius: '20px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: '600' },
  searchInput: { padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', width: '100%', maxWidth: '360px', fontSize: '0.95rem', boxSizing: 'border-box' },
  list: { display: 'flex', flexDirection: 'column', gap: '10px' },
  item: { display: 'flex', alignItems: 'center', background: '#fff', borderRadius: '10px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', overflow: 'hidden' },
  itemMain: { display: 'flex', alignItems: 'center', gap: '16px', flex: 1, padding: '14px 20px', textDecoration: 'none', color: '#1e293b' },
  company: { fontWeight: '700', minWidth: '160px' },
  role: { color: '#64748b', flex: 1, fontSize: '0.9rem' },
  date: { color: '#94a3b8', fontSize: '0.8rem' },
  badge: { color: '#fff', padding: '3px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '600', whiteSpace: 'nowrap' },
  deleteBtn: { background: 'none', border: 'none', cursor: 'pointer', padding: '14px 16px', fontSize: '1.1rem', color: '#94a3b8' },
  empty: { color: '#94a3b8', textAlign: 'center', padding: '40px 0' },
};
