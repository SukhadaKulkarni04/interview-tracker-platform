import { useEffect, useState } from 'react';
import api from '../api/axiosInstance';

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ topic: '', content: '' });
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadNotes(); }, []);

  const loadNotes = async () => {
    setLoading(true);
    try { const res = await api.get('/api/notes'); setNotes(res.data); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) await api.put(`/api/notes/${editId}`, form);
    else await api.post('/api/notes', form);
    setForm({ topic: '', content: '' });
    setEditId(null);
    setShowForm(false);
    loadNotes();
  };

  const handleEdit = (note) => { setForm({ topic: note.topic, content: note.content }); setEditId(note.id); setShowForm(true); };
  const handleDelete = async (id) => { if (!window.confirm('Delete this note?')) return; await api.delete(`/api/notes/${id}`); loadNotes(); };

  const filtered = notes.filter(n => !search || n.topic.toLowerCase().includes(search.toLowerCase()) || n.content.toLowerCase().includes(search.toLowerCase()));

  // Color per topic
  const topicColors = ['#4f46e5', '#7c3aed', '#0284c7', '#059669', '#d97706', '#dc2626', '#9333ea', '#db2777'];
  const getTopicColor = (topic) => topicColors[Math.abs([...topic].reduce((a, c) => a + c.charCodeAt(0), 0)) % topicColors.length];

  return (
    <div style={s.page}>
      <div style={s.pageHeader}>
        <div>
          <h1 style={s.title}>Prep Notes</h1>
          <p style={s.sub}>{notes.length} notes saved</p>
        </div>
        <button style={s.addBtn} onClick={() => { setShowForm(!showForm); setEditId(null); setForm({ topic: '', content: '' }); }}>
          {showForm ? '✕ Cancel' : '+ New Note'}
        </button>
      </div>

      {showForm && (
        <div style={s.formCard}>
          <h3 style={s.formTitle}>{editId ? '✏ Edit Note' : '📝 New Note'}</h3>
          <form onSubmit={handleSubmit} style={s.form}>
            <div style={s.field}>
              <label style={s.label}>Topic</label>
              <input style={s.input} placeholder="e.g. Binary Search, System Design, React Hooks" value={form.topic} onChange={e => setForm({ ...form, topic: e.target.value })} required />
            </div>
            <div style={s.field}>
              <label style={s.label}>Notes</label>
              <textarea style={s.textarea} placeholder="Write your notes here..." value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} required />
            </div>
            <button style={s.saveBtn} type="submit">{editId ? 'Update Note' : 'Save Note'}</button>
          </form>
        </div>
      )}

      <div style={s.searchRow}>
        <input style={s.searchInput} placeholder="🔍  Search notes..." value={search} onChange={e => setSearch(e.target.value)} />
        <span style={s.searchCount}>{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {loading ? (
        <div style={s.loadingState}>Loading notes...</div>
      ) : filtered.length === 0 ? (
        <div style={s.emptyState}>
          <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>📝</div>
          <p>{search ? 'No notes match your search.' : 'No notes yet. Create your first one!'}</p>
        </div>
      ) : (
        <div style={s.grid}>
          {filtered.map(n => {
            const color = getTopicColor(n.topic);
            return (
              <div key={n.id} style={s.card}>
                <div style={s.cardTop}>
                  <div style={{ ...s.topicTag, background: color + '18', color }}>
                    {n.topic}
                  </div>
                  <div style={s.cardActions}>
                    <button style={s.editBtn} onClick={() => handleEdit(n)}>Edit</button>
                    <button style={s.deleteBtn} onClick={() => handleDelete(n.id)}>
                      <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>
                    </button>
                  </div>
                </div>
                <div style={{ ...s.cardAccent, background: color }} />
                <p style={s.content}>{n.content}</p>
                <p style={s.date}>{n.updatedAt ? new Date(n.updatedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : ''}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const s = {
  page: { padding: '32px', maxWidth: 1100, margin: '0 auto' },
  pageHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 },
  title: { fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 4 },
  sub: { color: '#64748b', fontSize: '0.875rem' },
  addBtn: { background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 8, fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer', boxShadow: '0 2px 8px rgba(79,70,229,0.35)', flexShrink: 0 },

  formCard: { background: '#fff', borderRadius: 14, padding: 24, marginBottom: 24, border: '1px solid #e0e7ff', boxShadow: '0 4px 16px rgba(79,70,229,0.08)' },
  formTitle: { margin: '0 0 18px', fontSize: '1rem', fontWeight: 700, color: '#0f172a' },
  form: { display: 'flex', flexDirection: 'column', gap: 14 },
  field: { display: 'flex', flexDirection: 'column', gap: 5 },
  label: { fontSize: '0.72rem', fontWeight: 700, color: '#374151', textTransform: 'uppercase', letterSpacing: '0.04em' },
  input: { padding: '9px 12px', border: '1.5px solid #e2e8f0', borderRadius: 7, fontSize: '0.875rem', background: '#fafafa', color: '#0f172a', outline: 'none' },
  textarea: { padding: '9px 12px', border: '1.5px solid #e2e8f0', borderRadius: 7, fontSize: '0.875rem', minHeight: 120, resize: 'vertical', background: '#fafafa', color: '#0f172a', outline: 'none', lineHeight: 1.6 },
  saveBtn: { alignSelf: 'flex-start', background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', color: '#fff', border: 'none', padding: '9px 22px', borderRadius: 8, fontWeight: 700, cursor: 'pointer', fontSize: '0.875rem' },

  searchRow: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 },
  searchInput: { padding: '9px 14px', border: '1.5px solid #e2e8f0', borderRadius: 8, width: '100%', maxWidth: 360, fontSize: '0.875rem', background: '#fff', color: '#0f172a', outline: 'none' },
  searchCount: { color: '#94a3b8', fontSize: '0.82rem', whiteSpace: 'nowrap' },

  loadingState: { textAlign: 'center', padding: '60px 0', color: '#94a3b8' },
  emptyState: { textAlign: 'center', padding: '60px 0', color: '#94a3b8' },

  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 16 },
  card: { background: '#fff', borderRadius: 12, padding: '18px 20px', border: '1px solid #f1f5f9', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', gap: 10 },
  cardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 },
  topicTag: { padding: '4px 12px', borderRadius: 99, fontSize: '0.78rem', fontWeight: 700, maxWidth: '70%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  cardActions: { display: 'flex', gap: 4, flexShrink: 0 },
  editBtn: { background: '#f1f5f9', border: 'none', padding: '4px 10px', borderRadius: 5, cursor: 'pointer', fontSize: '0.75rem', fontWeight: 600, color: '#374151' },
  deleteBtn: { background: '#fef2f2', border: 'none', padding: '4px 6px', borderRadius: 5, cursor: 'pointer', color: '#dc2626', display: 'flex', alignItems: 'center' },
  cardAccent: { height: 2, borderRadius: 99, opacity: 0.3 },
  content: { color: '#475569', fontSize: '0.85rem', lineHeight: 1.7, whiteSpace: 'pre-wrap', flex: 1, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 6, WebkitBoxOrient: 'vertical' },
  date: { color: '#94a3b8', fontSize: '0.72rem' },
};
