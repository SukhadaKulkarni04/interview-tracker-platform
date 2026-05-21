import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance';

const outcomeColor = { PENDING: '#94a3b8', PASSED: '#34d399', FAILED: '#f87171', NO_SHOW: '#fbbf24' };
const STATUSES = ['APPLIED', 'SHORTLISTED', 'INTERVIEW_SCHEDULED', 'OFFERED', 'REJECTED'];
const OUTCOMES = ['PENDING', 'PASSED', 'FAILED', 'NO_SHOW'];

export default function InterviewDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [interview, setInterview] = useState(null);
  const [rounds, setRounds] = useState([]);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [roundForm, setRoundForm] = useState({ roundType: '', scheduledAt: '', outcome: 'PENDING', feedback: '' });
  const [showRoundForm, setShowRoundForm] = useState(false);

  useEffect(() => {
    loadAll();
  }, [id]);

  const loadAll = async () => {
    const [intRes, roundRes] = await Promise.all([
      api.get(`/api/interviews/${id}`),
      api.get(`/api/interviews/${id}/rounds`),
    ]);
    setInterview(intRes.data);
    setEditForm(intRes.data);
    setRounds(roundRes.data);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await api.put(`/api/interviews/${id}`, editForm);
    setEditing(false);
    loadAll();
  };

  const handleAddRound = async (e) => {
    e.preventDefault();
    await api.post(`/api/interviews/${id}/rounds`, roundForm);
    setRoundForm({ roundType: '', scheduledAt: '', outcome: 'PENDING', feedback: '' });
    setShowRoundForm(false);
    loadAll();
  };

  const handleDeleteRound = async (rid) => {
    if (!window.confirm('Delete this round?')) return;
    await api.delete(`/api/interviews/${id}/rounds/${rid}`);
    loadAll();
  };

  if (!interview) return <div style={styles.loading}>Loading...</div>;

  return (
    <div style={styles.page}>
      <button style={styles.back} onClick={() => navigate('/interviews')}>← Back</button>

      <div style={styles.card}>
        {editing ? (
          <form onSubmit={handleUpdate}>
            <div style={styles.editGrid}>
              <input style={styles.input} value={editForm.companyName || ''} onChange={e => setEditForm({ ...editForm, companyName: e.target.value })} placeholder="Company" />
              <input style={styles.input} value={editForm.role || ''} onChange={e => setEditForm({ ...editForm, role: e.target.value })} placeholder="Role" />
              <select style={styles.input} value={editForm.status || ''} onChange={e => setEditForm({ ...editForm, status: e.target.value })}>
                {STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
              <input style={styles.input} type="date" value={editForm.appliedDate || ''} onChange={e => setEditForm({ ...editForm, appliedDate: e.target.value })} />
            </div>
            <textarea style={styles.textarea} value={editForm.notes || ''} onChange={e => setEditForm({ ...editForm, notes: e.target.value })} placeholder="Notes" />
            <button style={styles.saveBtn} type="submit">Save</button>
            <button style={styles.cancelBtn} type="button" onClick={() => setEditing(false)}>Cancel</button>
          </form>
        ) : (
          <>
            <div style={styles.cardHeader}>
              <div>
                <h2 style={styles.company}>{interview.companyName}</h2>
                <p style={styles.role}>{interview.role}</p>
              </div>
              <div style={styles.actions}>
                <span style={{ ...styles.badge, background: '#38bdf8' }}>{interview.status}</span>
                <button style={styles.editBtn} onClick={() => setEditing(true)}>Edit</button>
              </div>
            </div>
            {interview.appliedDate && <p style={styles.meta}>Applied: {interview.appliedDate}</p>}
            {interview.jobUrl && <a style={styles.link} href={interview.jobUrl} target="_blank" rel="noreferrer">View Job Posting →</a>}
            {interview.notes && <p style={styles.notes}>{interview.notes}</p>}
          </>
        )}
      </div>

      <div style={styles.card}>
        <div style={styles.roundsHeader}>
          <h3>Interview Rounds</h3>
          <button style={styles.addBtn} onClick={() => setShowRoundForm(!showRoundForm)}>
            {showRoundForm ? 'Cancel' : '+ Add Round'}
          </button>
        </div>

        {showRoundForm && (
          <form style={styles.roundForm} onSubmit={handleAddRound}>
            <input style={styles.input} placeholder="Round type (e.g. Technical, HR)" value={roundForm.roundType} onChange={e => setRoundForm({ ...roundForm, roundType: e.target.value })} required />
            <input style={styles.input} type="datetime-local" value={roundForm.scheduledAt} onChange={e => setRoundForm({ ...roundForm, scheduledAt: e.target.value })} />
            <select style={styles.input} value={roundForm.outcome} onChange={e => setRoundForm({ ...roundForm, outcome: e.target.value })}>
              {OUTCOMES.map(o => <option key={o}>{o}</option>)}
            </select>
            <textarea style={styles.textarea} placeholder="Feedback / notes" value={roundForm.feedback} onChange={e => setRoundForm({ ...roundForm, feedback: e.target.value })} />
            <button style={styles.saveBtn} type="submit">Add Round</button>
          </form>
        )}

        {/* Timeline of rounds */}
        <div style={styles.timeline}>
          {rounds.length === 0 ? <p style={styles.empty}>No rounds added yet.</p> : rounds.map((r, idx) => (
            <div key={r.id} style={styles.timelineItem}>
              <div style={styles.timelineDot} />
              {idx < rounds.length - 1 && <div style={styles.timelineLine} />}
              <div style={styles.timelineContent}>
                <div style={styles.roundHeader}>
                  <strong>{r.roundType || 'Round'}</strong>
                  <span style={{ ...styles.badge, background: outcomeColor[r.outcome] || '#94a3b8' }}>{r.outcome}</span>
                  <button style={styles.deleteBtn} onClick={() => handleDeleteRound(r.id)}>🗑</button>
                </div>
                {r.scheduledAt && <p style={styles.meta}>Scheduled: {new Date(r.scheduledAt).toLocaleString()}</p>}
                {r.feedback && <p style={styles.feedback}>{r.feedback}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { padding: '32px', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' },
  loading: { padding: '60px', textAlign: 'center', color: '#64748b' },
  back: { background: 'none', border: 'none', color: '#38bdf8', cursor: 'pointer', fontSize: '0.95rem', marginBottom: '16px' },
  card: { background: '#fff', borderRadius: '10px', padding: '24px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' },
  company: { margin: 0, fontSize: '1.5rem' },
  role: { color: '#64748b', margin: '4px 0 0' },
  actions: { display: 'flex', alignItems: 'center', gap: '12px' },
  badge: { color: '#fff', padding: '3px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '600' },
  editBtn: { background: '#e2e8f0', border: 'none', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem' },
  meta: { color: '#94a3b8', fontSize: '0.85rem', margin: '4px 0' },
  link: { color: '#38bdf8', fontSize: '0.9rem' },
  notes: { marginTop: '12px', color: '#475569', background: '#f8fafc', padding: '12px', borderRadius: '6px' },
  editGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' },
  input: { padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '0.95rem', width: '100%', boxSizing: 'border-box' },
  textarea: { width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '6px', minHeight: '80px', marginBottom: '12px', boxSizing: 'border-box' },
  saveBtn: { background: '#38bdf8', color: '#0f172a', border: 'none', padding: '8px 20px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', marginRight: '8px' },
  cancelBtn: { background: '#e2e8f0', border: 'none', padding: '8px 20px', borderRadius: '6px', cursor: 'pointer' },
  roundsHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' },
  addBtn: { background: '#38bdf8', color: '#0f172a', border: 'none', padding: '8px 16px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.85rem' },
  roundForm: { background: '#f8fafc', padding: '16px', borderRadius: '8px', marginBottom: '16px', display: 'grid', gap: '10px' },
  timeline: { position: 'relative', paddingLeft: '24px' },
  timelineItem: { position: 'relative', marginBottom: '20px' },
  timelineDot: { position: 'absolute', left: '-24px', top: '6px', width: '12px', height: '12px', borderRadius: '50%', background: '#38bdf8' },
  timelineLine: { position: 'absolute', left: '-18px', top: '18px', width: '2px', height: '100%', background: '#e2e8f0' },
  timelineContent: { background: '#f8fafc', borderRadius: '8px', padding: '14px' },
  roundHeader: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px' },
  feedback: { color: '#475569', fontSize: '0.9rem', margin: '8px 0 0' },
  deleteBtn: { background: 'none', border: 'none', cursor: 'pointer', marginLeft: 'auto', color: '#94a3b8' },
  empty: { color: '#94a3b8', textAlign: 'center', padding: '20px 0' },
};
