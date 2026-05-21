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
    try {
      const res = await api.get('/api/notes');
      setNotes(res.data);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await api.put(`/api/notes/${editId}`, form);
    } else {
      await api.post('/api/notes', form);
    }
    setForm({ topic: '', content: '' });
    setEditId(null);
    setShowForm(false);
    loadNotes();
  };

  const handleEdit = (note) => {
    setForm({ topic: note.topic, content: note.content });
    setEditId(note.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this note?')) return;
    await api.delete(`/api/notes/${id}`);
    loadNotes();
  };

  const filtered = notes.filter(n =>
    !search || n.topic.toLowerCase().includes(search.toLowerCase()) || n.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1>Prep Notes</h1>
        <button style={styles.addBtn} onClick={() => { setShowForm(!showForm); setEditId(null); setForm({ topic: '', content: '' }); }}>
          {showForm ? 'Cancel' : '+ New Note'}
        </button>
      </div>

      {showForm && (
        <form style={styles.form} onSubmit={handleSubmit}>
          <h3 style={{ marginTop: 0 }}>{editId ? 'Edit Note' : 'New Note'}</h3>
          <input style={styles.input} placeholder="Topic (e.g. Binary Search, System Design)" value={form.topic} onChange={e => setForm({ ...form, topic: e.target.value })} required />
          <textarea style={styles.textarea} placeholder="Write your notes here..." value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} required />
          <button style={styles.saveBtn} type="submit">{editId ? 'Update' : 'Save Note'}</button>
        </form>
      )}

      <input style={styles.searchInput} placeholder="Search notes..." value={search} onChange={e => setSearch(e.target.value)} />

      {loading ? <p style={styles.empty}>Loading...</p> : filtered.length === 0 ? (
        <p style={styles.empty}>No notes found. Create your first one!</p>
      ) : (
        <div style={styles.grid}>
          {filtered.map(n => (
            <div key={n.id} style={styles.card}>
              <div style={styles.cardHeader}>
                <span style={styles.topic}>{n.topic}</span>
                <div style={styles.cardActions}>
                  <button style={styles.editBtn} onClick={() => handleEdit(n)}>Edit</button>
                  <button style={styles.deleteBtn} onClick={() => handleDelete(n.id)}>🗑</button>
                </div>
              </div>
              <p style={styles.content}>{n.content}</p>
              <span style={styles.date}>{n.updatedAt ? new Date(n.updatedAt).toLocaleDateString() : ''}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { padding: '32px', maxWidth: '1100px', margin: '0 auto', fontFamily: 'sans-serif' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
  addBtn: { background: '#38bdf8', color: '#0f172a', border: 'none', padding: '10px 20px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' },
  form: { background: '#fff', padding: '24px', borderRadius: '10px', marginBottom: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', display: 'flex', flexDirection: 'column', gap: '12px' },
  input: { padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '0.95rem' },
  textarea: { padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '0.95rem', minHeight: '120px' },
  saveBtn: { background: '#34d399', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', alignSelf: 'flex-start' },
  searchInput: { padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', width: '100%', maxWidth: '360px', marginBottom: '20px', fontSize: '0.95rem', boxSizing: 'border-box' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' },
  card: { background: '#fff', borderRadius: '10px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' },
  topic: { background: '#dbeafe', color: '#1d4ed8', padding: '4px 10px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: '700' },
  cardActions: { display: 'flex', gap: '8px' },
  editBtn: { background: '#e2e8f0', border: 'none', padding: '4px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' },
  deleteBtn: { background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', fontSize: '1rem' },
  content: { color: '#475569', fontSize: '0.9rem', lineHeight: '1.6', whiteSpace: 'pre-wrap', margin: '0 0 10px' },
  date: { color: '#94a3b8', fontSize: '0.75rem' },
  empty: { color: '#94a3b8', textAlign: 'center', padding: '40px 0' },
};
