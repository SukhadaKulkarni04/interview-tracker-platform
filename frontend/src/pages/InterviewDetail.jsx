import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance';

const outcomeStyle = {
  PENDING:  { bg: '#f8fafc', color: '#64748b' },
  PASSED:   { bg: '#ecfdf5', color: '#059669' },
  FAILED:   { bg: '#fef2f2', color: '#dc2626' },
  NO_SHOW:  { bg: '#fffbeb', color: '#d97706' },
};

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

  useEffect(() => { loadAll(); }, [id]);

  const loadAll = async () => {
    const [intRes, roundRes] = await Promise.all([
      api.get(`/api/interviews/${id}`),
      api.get(`/api/interviews/${id}/rounds`),
    ]);
    setInterview(intRes.data);
    setEditForm(intRes.data);
    setRounds(roundRes.data);
  };

  const handleUpdate = async (e) => { e.preventDefault(); await api.put(`/api/interviews/${id}`, editForm); setEditing(false); loadAll(); };
  const handleAddRound = async (e) => { e.preventDefault(); await api.post(`/api/interviews/${id}/rounds`, roundForm); setRoundForm({ roundType: '', scheduledAt: '', outcome: 'PENDING', feedback: '' }); setShowRoundForm(false); loadAll(); };
  const handleDeleteRound = async (rid) => { if (!window.confirm('Delete this round?')) return; await api.delete(`/api/interviews/${id}/rounds/${rid}`); loadAll(); };

  if (!interview) return <div style={s.loading}><div style={s.spinner} /></div>;

  return (
    <div style={s.page}>
      {/* Back */}
      <button style={s.back} onClick={() => navigate('/interviews')}>
        ← Back to Applications
      </button>

      {/* Main card */}
      <div style={s.card}>
        {editing ? (
          <form onSubmit={handleUpdate}>
            <h3 style={s.cardTitle}>Edit Application</h3>
            <div style={s.editGrid}>
              <div style={s.field}><label style={s.label}>Company</label>
                <input style={s.input} value={editForm.companyName || ''} onChange={e => setEditForm({ ...editForm, companyName: e.target.value })} /></div>
              <div style={s.field}><label style={s.label}>Role</label>
                <input style={s.input} value={editForm.role || ''} onChange={e => setEditForm({ ...editForm, role: e.target.value })} /></div>
              <div style={s.field}><label style={s.label}>Status</label>
                <select style={s.input} value={editForm.status || ''} onChange={e => setEditForm({ ...editForm, status: e.target.value })}>
                  {STATUSES.map(st => <option key={st}>{st}</option>)}
                </select></div>
              <div style={s.field}><label style={s.label}>Applied Date</label>
                <input style={s.input} type="date" value={editForm.appliedDate || ''} onChange={e => setEditForm({ ...editForm, appliedDate: e.target.value })} /></div>
              <div style={{ ...s.field, gridColumn: '1 / -1' }}><label style={s.label}>Notes</label>
                <textarea style={s.textarea} value={editForm.notes || ''} onChange={e => setEditForm({ ...editForm, notes: e.target.value })} /></div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button style={s.saveBtn} type="submit">Save Changes</button>
              <button style={s.cancelBtn} type="button" onClick={() => setEditing(false)}>Cancel</button>
            </div>
          </form>
        ) : (
          <div>
            <div style={s.cardHeader}>
              <div style={s.companyRow}>
                <div style={s.companyInitial}>{interview.companyName?.charAt(0)}</div>
                <div>
                  <h2 style={s.companyName}>{interview.companyName}</h2>
                  <p style={s.role}>{interview.role}</p>
                </div>
              </div>
              <div style={s.headerRight}>
                <span style={{ ...s.statusBadge, ...getStatusStyle(interview.status) }}>{interview.status?.replace(/_/g, ' ')}</span>
                <button style={s.editBtn} onClick={() => setEditing(true)}>✏ Edit</button>
              </div>
            </div>
            <div style={s.metaRow}>
              {interview.appliedDate && <span style={s.meta}>📅 Applied: {interview.appliedDate}</span>}
              {interview.jobUrl && <a style={s.jobLink} href={interview.jobUrl} target="_blank" rel="noreferrer">🔗 View Job Posting</a>}
            </div>
            {interview.notes && (
              <div style={s.notesBox}>
                <p style={s.notesLabel}>Notes</p>
                <p style={s.notesContent}>{interview.notes}</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Rounds card */}
      <div style={s.card}>
        <div style={s.roundsHeader}>
          <h3 style={s.cardTitle}>Interview Rounds</h3>
          <button style={s.addRoundBtn} onClick={() => setShowRoundForm(!showRoundForm)}>
            {showRoundForm ? '✕ Cancel' : '+ Add Round'}
          </button>
        </div>

        {showRoundForm && (
          <form style={s.roundForm} onSubmit={handleAddRound}>
            <div style={s.roundFormGrid}>
              <div style={s.field}><label style={s.label}>Round Type *</label>
                <input style={s.input} placeholder="e.g. Technical, HR, System Design" value={roundForm.roundType} onChange={e => setRoundForm({ ...roundForm, roundType: e.target.value })} required /></div>
              <div style={s.field}><label style={s.label}>Scheduled At</label>
                <input style={s.input} type="datetime-local" value={roundForm.scheduledAt} onChange={e => setRoundForm({ ...roundForm, scheduledAt: e.target.value })} /></div>
              <div style={s.field}><label style={s.label}>Outcome</label>
                <select style={s.input} value={roundForm.outcome} onChange={e => setRoundForm({ ...roundForm, outcome: e.target.value })}>
                  {OUTCOMES.map(o => <option key={o}>{o}</option>)}
                </select></div>
              <div style={{ ...s.field, gridColumn: '1 / -1' }}><label style={s.label}>Feedback</label>
                <textarea style={s.textarea} placeholder="How did it go?" value={roundForm.feedback} onChange={e => setRoundForm({ ...roundForm, feedback: e.target.value })} /></div>
            </div>
            <button style={s.saveBtn} type="submit">Add Round</button>
          </form>
        )}

        {/* Timeline */}
        {rounds.length === 0 ? (
          <div style={s.emptyRounds}>
            <p>📅 No rounds added yet. Schedule your first round above.</p>
          </div>
        ) : (
          <div style={s.timeline}>
            {rounds.map((r, idx) => {
              const os = outcomeStyle[r.outcome] || outcomeStyle.PENDING;
              return (
                <div key={r.id} style={s.timelineItem}>
                  <div style={s.timelineLeft}>
                    <div style={{ ...s.timelineDot, background: os.color }} />
                    {idx < rounds.length - 1 && <div style={s.timelineLine} />}
                  </div>
                  <div style={s.timelineContent}>
                    <div style={s.roundHeader}>
                      <strong style={s.roundType}>{r.roundType || 'Round'}</strong>
                      <span style={{ ...s.outcomeBadge, background: os.bg, color: os.color }}>{r.outcome}</span>
                      <button style={s.deleteRoundBtn} onClick={() => handleDeleteRound(r.id)}>🗑</button>
                    </div>
                    {r.scheduledAt && <p style={s.roundMeta}>📅 {new Date(r.scheduledAt).toLocaleString()}</p>}
                    {r.feedback && <p style={s.feedback}>{r.feedback}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function getStatusStyle(status) {
  const map = {
    APPLIED:             { background: '#eff6ff', color: '#2563eb' },
    SHORTLISTED:         { background: '#f0fdf4', color: '#16a34a' },
    INTERVIEW_SCHEDULED: { background: '#fdf4ff', color: '#9333ea' },
    OFFERED:             { background: '#ecfdf5', color: '#059669' },
    REJECTED:            { background: '#fef2f2', color: '#dc2626' },
  };
  return map[status] || map.APPLIED;
}

const s = {
  page: { padding: '32px', maxWidth: 820, margin: '0 auto' },
  loading: { display: 'flex', justifyContent: 'center', padding: '80px', },
  spinner: { width: 32, height: 32, border: '3px solid #e2e8f0', borderTopColor: '#4f46e5', borderRadius: '50%', animation: 'spin 0.7s linear infinite' },
  back: { background: 'none', border: 'none', color: '#4f46e5', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600, marginBottom: 20, padding: 0, display: 'flex', alignItems: 'center', gap: 4 },
  card: { background: '#fff', borderRadius: 16, padding: '24px 28px', marginBottom: 20, border: '1px solid #f1f5f9', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' },
  cardTitle: { fontSize: '1rem', fontWeight: 700, color: '#0f172a', marginBottom: 20 },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 14 },
  companyRow: { display: 'flex', alignItems: 'center', gap: 14 },
  companyInitial: { width: 48, height: 48, borderRadius: 12, background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', color: '#fff', fontWeight: 800, fontSize: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  companyName: { fontSize: '1.4rem', fontWeight: 800, letterSpacing: '-0.3px', marginBottom: 2 },
  role: { color: '#64748b', fontSize: '0.9rem' },
  headerRight: { display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' },
  statusBadge: { padding: '5px 12px', borderRadius: 99, fontSize: '0.78rem', fontWeight: 700 },
  editBtn: { background: '#f1f5f9', border: 'none', padding: '7px 16px', borderRadius: 7, cursor: 'pointer', fontSize: '0.82rem', fontWeight: 600, color: '#374151' },
  metaRow: { display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 12 },
  meta: { color: '#64748b', fontSize: '0.82rem' },
  jobLink: { color: '#4f46e5', fontSize: '0.82rem', fontWeight: 600 },
  notesBox: { background: '#fafafa', border: '1px solid #f1f5f9', borderRadius: 8, padding: '12px 14px', marginTop: 8 },
  notesLabel: { fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 4 },
  notesContent: { color: '#475569', fontSize: '0.875rem', lineHeight: 1.7, whiteSpace: 'pre-wrap' },
  editGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 16px', marginBottom: 16 },
  field: { display: 'flex', flexDirection: 'column', gap: 5 },
  label: { fontSize: '0.72rem', fontWeight: 700, color: '#374151', textTransform: 'uppercase', letterSpacing: '0.04em' },
  input: { padding: '9px 12px', border: '1.5px solid #e2e8f0', borderRadius: 7, fontSize: '0.875rem', background: '#fafafa', color: '#0f172a', outline: 'none' },
  textarea: { padding: '9px 12px', border: '1.5px solid #e2e8f0', borderRadius: 7, fontSize: '0.875rem', minHeight: 72, resize: 'vertical', background: '#fafafa', color: '#0f172a', outline: 'none' },
  saveBtn: { background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', color: '#fff', border: 'none', padding: '9px 22px', borderRadius: 8, fontWeight: 700, cursor: 'pointer', fontSize: '0.875rem' },
  cancelBtn: { background: '#f1f5f9', border: 'none', padding: '9px 18px', borderRadius: 8, cursor: 'pointer', fontSize: '0.875rem', color: '#475569' },
  roundsHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  addRoundBtn: { background: '#eef2ff', color: '#4f46e5', border: '1.5px solid #c7d2fe', padding: '7px 16px', borderRadius: 7, fontWeight: 700, cursor: 'pointer', fontSize: '0.82rem' },
  roundForm: { background: '#fafafe', border: '1px solid #e0e7ff', borderRadius: 10, padding: 18, marginBottom: 20 },
  roundFormGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 14px', marginBottom: 12 },
  emptyRounds: { textAlign: 'center', padding: '32px 0', color: '#94a3b8', fontSize: '0.9rem' },
  timeline: { display: 'flex', flexDirection: 'column', gap: 0 },
  timelineItem: { display: 'flex', gap: 16 },
  timelineLeft: { display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 4, flexShrink: 0 },
  timelineDot: { width: 12, height: 12, borderRadius: '50%', flexShrink: 0 },
  timelineLine: { width: 2, flex: 1, background: '#e2e8f0', margin: '4px 0 0' },
  timelineContent: { flex: 1, background: '#fafafa', border: '1px solid #f1f5f9', borderRadius: 10, padding: '14px 16px', marginBottom: 12 },
  roundHeader: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 },
  roundType: { fontSize: '0.9rem', color: '#0f172a', flex: 1 },
  outcomeBadge: { padding: '2px 8px', borderRadius: 99, fontSize: '0.7rem', fontWeight: 700 },
  deleteRoundBtn: { background: 'none', border: 'none', cursor: 'pointer', color: '#cbd5e1', fontSize: '0.9rem' },
  roundMeta: { color: '#64748b', fontSize: '0.78rem', marginBottom: 4 },
  feedback: { color: '#475569', fontSize: '0.82rem', lineHeight: 1.6 },
};
