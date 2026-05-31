import { useEffect, useState } from 'react';
import api from '../api/axiosInstance';

const TOPICS = ['All', 'Arrays & Hashing', 'Two Pointers', 'Sliding Window', 'Stack', 'Binary Search', 'Linked List', 'Trees', 'Dynamic Programming', 'Graphs'];
const DIFFICULTIES = ['All', 'EASY', 'MEDIUM', 'HARD'];

const diffStyle = {
  EASY:   { color: '#059669', bg: '#ecfdf5', border: '#a7f3d0' },
  MEDIUM: { color: '#d97706', bg: '#fffbeb', border: '#fde68a' },
  HARD:   { color: '#dc2626', bg: '#fef2f2', border: '#fecaca' },
};

export default function Dsa() {
  const [problems, setProblems] = useState([]);
  const [progress, setProgress] = useState({});
  const [summary, setSummary] = useState([]);
  const [topicFilter, setTopicFilter] = useState('All');
  const [diffFilter, setDiffFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [toggling, setToggling] = useState(null);

  useEffect(() => { loadAll(); }, []);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [probRes, summaryRes, myProgressRes] = await Promise.all([
        api.get('/api/dsa/problems'),
        api.get('/api/dsa/progress'),
        api.get('/api/dsa/my-progress'),
      ]);
      setProblems(probRes.data);
      setSummary(summaryRes.data);

      // Rebuild progress map so checkboxes survive page refresh
      const progressMap = {};
      myProgressRes.data.forEach(p => {
        progressMap[p.problemId] = {
          isSolved: p.isSolved,
          revisionCount: p.revisionCount,
          notes: p.notes,
        };
      });
      setProgress(progressMap);
    } finally { setLoading(false); }
  };

  const toggleSolved = async (problem) => {
    if (toggling === problem.id) return;
    setToggling(problem.id);
    const current = progress[problem.id];
    const newSolved = !(current?.isSolved);
    setProgress(prev => ({ ...prev, [problem.id]: { ...prev[problem.id], isSolved: newSolved } }));
    try {
      await api.put(`/api/dsa/progress/${problem.id}`, { isSolved: newSolved });
      const sumRes = await api.get('/api/dsa/progress');
      setSummary(sumRes.data);
    } catch {
      setProgress(prev => ({ ...prev, [problem.id]: { ...prev[problem.id], isSolved: !newSolved } }));
    }
    setToggling(null);
  };

  const filtered = problems.filter(p => {
    const matchTopic = topicFilter === 'All' || p.topic === topicFilter;
    const matchDiff = diffFilter === 'All' || p.difficulty === diffFilter;
    return matchTopic && matchDiff;
  });

  const solvedIds = new Set(Object.entries(progress).filter(([, v]) => v.isSolved).map(([k]) => Number(k)));
  const totalProblems = problems.length;
  const totalSolved = solvedIds.size;
  const overallPct = totalProblems ? Math.round((totalSolved / totalProblems) * 100) : 0;

  return (
    <div style={s.page}>
      {/* Header */}
      <div style={s.pageHeader}>
        <div>
          <h1 style={s.title}>DSA Practice</h1>
          <p style={s.sub}>{totalSolved} / {totalProblems} problems solved</p>
        </div>
        <div style={s.overallPctBox}>
          <span style={s.overallPct}>{overallPct}%</span>
          <span style={s.overallLabel}>complete</span>
        </div>
      </div>

      {/* Overall progress bar */}
      <div style={s.overallBar}>
        <div style={{ ...s.overallFill, width: `${overallPct}%` }} />
      </div>

      {/* Topic summary */}
      <div style={s.summaryScroll}>
        {summary.map(t => {
          const pct = t.totalCount ? Math.round((t.solvedCount / t.totalCount) * 100) : 0;
          return (
            <button key={t.topic} style={{ ...s.summaryChip, ...(topicFilter === t.topic ? s.summaryChipActive : {}) }}
              onClick={() => setTopicFilter(topicFilter === t.topic ? 'All' : t.topic)}>
              <span style={s.summaryTopic}>{t.topic}</span>
              <span style={s.summaryCount}>{t.solvedCount}/{t.totalCount || '?'}</span>
              <div style={s.chipBar}>
                <div style={{ ...s.chipFill, width: `${pct}%` }} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div style={s.filtersRow}>
        <div style={s.filterGroup}>
          <span style={s.filterGroupLabel}>Topic</span>
          <div style={s.chips}>
            {TOPICS.map(t => (
              <button key={t}
                style={{ ...s.chip, background: topicFilter === t ? '#4f46e5' : '#fff', color: topicFilter === t ? '#fff' : '#64748b', border: `1.5px solid ${topicFilter === t ? '#4f46e5' : '#e2e8f0'}` }}
                onClick={() => setTopicFilter(t)}>{t}</button>
            ))}
          </div>
        </div>
        <div style={s.filterGroup}>
          <span style={s.filterGroupLabel}>Difficulty</span>
          <div style={s.chips}>
            {DIFFICULTIES.map(d => {
              const ds = d !== 'All' ? diffStyle[d] : null;
              const active = diffFilter === d;
              return (
                <button key={d}
                  style={{ ...s.chip, background: active && ds ? ds.bg : active ? '#f1f5f9' : '#fff', color: active && ds ? ds.color : active ? '#0f172a' : '#64748b', border: `1.5px solid ${active && ds ? ds.border : active ? '#e2e8f0' : '#e2e8f0'}`, fontWeight: active ? 700 : 500 }}
                  onClick={() => setDiffFilter(d)}>{d}</button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Problem list */}
      <div style={s.listHeader}>
        <span style={s.listCount}>{filtered.length} problems</span>
        <span style={s.listSolvedCount}>{filtered.filter(p => solvedIds.has(p.id)).length} solved</span>
      </div>

      {loading ? (
        <div style={s.loadingState}>Loading problems...</div>
      ) : (
        <div style={s.list}>
          {filtered.map((p, idx) => {
            const solved = solvedIds.has(p.id);
            const ds = diffStyle[p.difficulty];
            return (
              <div key={p.id} style={{ ...s.item, background: solved ? '#fafffe' : '#fff', borderLeft: solved ? '3px solid #059669' : '3px solid transparent' }}>
                <span style={s.itemNum}>{idx + 1}</span>
                <button style={{ ...s.checkbox, ...(solved ? s.checkboxChecked : {}) }}
                  onClick={() => toggleSolved(p)}
                  disabled={toggling === p.id}>
                  {solved && <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                </button>
                <div style={s.problemInfo}>
                  <a href={p.leetcodeUrl} target="_blank" rel="noreferrer"
                    style={{ ...s.problemTitle, color: solved ? '#64748b' : '#0f172a', textDecoration: solved ? 'line-through' : 'none' }}>
                    {p.title}
                  </a>
                  <span style={s.topicTag}>{p.topic}</span>
                </div>
                <span style={{ ...s.diffBadge, background: ds.bg, color: ds.color, border: `1px solid ${ds.border}` }}>
                  {p.difficulty}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const s = {
  page: { padding: '32px', maxWidth: 1000, margin: '0 auto' },
  pageHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  title: { fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 4 },
  sub: { color: '#64748b', fontSize: '0.875rem' },
  overallPctBox: { textAlign: 'right' },
  overallPct: { display: 'block', fontSize: '2rem', fontWeight: 800, color: '#4f46e5', letterSpacing: '-1px', lineHeight: 1 },
  overallLabel: { fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' },

  overallBar: { height: 8, background: '#f1f5f9', borderRadius: 99, marginBottom: 24, overflow: 'hidden' },
  overallFill: { height: '100%', background: 'linear-gradient(90deg,#4f46e5,#7c3aed)', borderRadius: 99, transition: 'width 800ms ease' },

  summaryScroll: { display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 },
  summaryChip: { background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 10, padding: '10px 14px', cursor: 'pointer', textAlign: 'left', minWidth: 130, transition: 'all 180ms' },
  summaryChipActive: { border: '1.5px solid #4f46e5', background: '#eef2ff' },
  summaryTopic: { display: 'block', fontSize: '0.72rem', color: '#64748b', fontWeight: 600, marginBottom: 2 },
  summaryCount: { display: 'block', fontSize: '0.95rem', fontWeight: 800, color: '#0f172a', marginBottom: 6 },
  chipBar: { height: 4, background: '#f1f5f9', borderRadius: 99, overflow: 'hidden' },
  chipFill: { height: '100%', background: 'linear-gradient(90deg,#4f46e5,#7c3aed)', borderRadius: 99 },

  filtersRow: { display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 },
  filterGroup: { display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' },
  filterGroupLabel: { fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', minWidth: 60 },
  chips: { display: 'flex', gap: 6, flexWrap: 'wrap' },
  chip: { padding: '4px 12px', borderRadius: 99, cursor: 'pointer', fontSize: '0.78rem', fontWeight: 500, transition: 'all 140ms' },

  listHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: 10 },
  listCount: { fontSize: '0.82rem', color: '#64748b' },
  listSolvedCount: { fontSize: '0.82rem', color: '#059669', fontWeight: 600 },

  loadingState: { textAlign: 'center', padding: '60px 0', color: '#94a3b8' },
  list: { display: 'flex', flexDirection: 'column', gap: 6 },
  item: { display: 'flex', alignItems: 'center', gap: 12, padding: '11px 16px', borderRadius: 8, border: '1px solid #f1f5f9', transition: 'all 180ms' },
  itemNum: { color: '#cbd5e1', fontSize: '0.75rem', minWidth: 24, textAlign: 'center' },
  checkbox: { width: 20, height: 20, borderRadius: 5, border: '2px solid #d1d5db', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 160ms' },
  checkboxChecked: { background: '#059669', border: '2px solid #059669' },
  problemInfo: { flex: 1, display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 },
  problemTitle: { fontWeight: 500, fontSize: '0.875rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
  topicTag: { background: '#eef2ff', color: '#4f46e5', padding: '2px 8px', borderRadius: 99, fontSize: '0.7rem', fontWeight: 600, flexShrink: 0 },
  diffBadge: { padding: '2px 10px', borderRadius: 99, fontSize: '0.7rem', fontWeight: 700, flexShrink: 0 },
};
