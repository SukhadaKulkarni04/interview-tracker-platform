import { useEffect, useState } from 'react';
import api from '../api/axiosInstance';

const TOPICS = ['All', 'Arrays & Hashing', 'Two Pointers', 'Sliding Window', 'Stack', 'Binary Search', 'Linked List', 'Trees', 'Dynamic Programming', 'Graphs'];
const DIFFICULTIES = ['All', 'EASY', 'MEDIUM', 'HARD'];
const diffColor = { EASY: '#34d399', MEDIUM: '#fbbf24', HARD: '#f87171' };

export default function Dsa() {
  const [problems, setProblems] = useState([]);
  const [progress, setProgress] = useState({});
  const [summary, setSummary] = useState([]);
  const [topicFilter, setTopicFilter] = useState('All');
  const [diffFilter, setDiffFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [probRes, summaryRes] = await Promise.all([
        api.get('/api/dsa/problems'),
        api.get('/api/dsa/progress'),
      ]);
      setProblems(probRes.data);
      setSummary(summaryRes.data);

      // Build a lookup of { problemId: { isSolved, revisionCount, notes } }
      const progressMap = {};
      // The progress endpoint returns summaries by topic, not per-problem
      // We get per-problem data by looking at the full problem list later
      setProgress(progressMap);
    } finally {
      setLoading(false);
    }
  };

  const toggleSolved = async (problem) => {
    const current = progress[problem.id];
    const newSolved = !(current?.isSolved);
    await api.put(`/api/dsa/progress/${problem.id}`, { isSolved: newSolved });
    setProgress(prev => ({ ...prev, [problem.id]: { ...prev[problem.id], isSolved: newSolved } }));
    // Reload summary
    const sumRes = await api.get('/api/dsa/progress');
    setSummary(sumRes.data);
  };

  const filtered = problems.filter(p => {
    const matchTopic = topicFilter === 'All' || p.topic === topicFilter;
    const matchDiff = diffFilter === 'All' || p.difficulty === diffFilter;
    return matchTopic && matchDiff;
  });

  const totalSolved = Object.values(progress).filter(p => p.isSolved).length;
  const solvedIds = new Set(Object.entries(progress).filter(([, v]) => v.isSolved).map(([k]) => Number(k)));

  return (
    <div style={styles.page}>
      <h1>DSA Practice</h1>

      {/* Summary bar */}
      <div style={styles.summaryRow}>
        {summary.map(t => (
          <div key={t.topic} style={styles.summaryCard}>
            <div style={styles.summaryTopic}>{t.topic}</div>
            <div style={styles.summaryCount}>{t.solvedCount} solved</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={styles.filtersRow}>
        <div>
          <span style={styles.filterLabel}>Topic:</span>
          {TOPICS.map(t => (
            <button key={t} style={{ ...styles.chip, background: topicFilter === t ? '#38bdf8' : '#e2e8f0', color: topicFilter === t ? '#fff' : '#374151' }}
              onClick={() => setTopicFilter(t)}>{t}</button>
          ))}
        </div>
        <div style={{ marginTop: '8px' }}>
          <span style={styles.filterLabel}>Difficulty:</span>
          {DIFFICULTIES.map(d => (
            <button key={d} style={{ ...styles.chip, background: diffFilter === d ? '#38bdf8' : '#e2e8f0', color: diffFilter === d ? '#fff' : '#374151' }}
              onClick={() => setDiffFilter(d)}>{d}</button>
          ))}
        </div>
      </div>

      {loading ? <p style={styles.empty}>Loading problems...</p> : (
        <div style={styles.list}>
          {filtered.map(p => {
            const solved = solvedIds.has(p.id);
            return (
              <div key={p.id} style={{ ...styles.item, background: solved ? '#f0fdf4' : '#fff' }}>
                <input type="checkbox" checked={solved} onChange={() => toggleSolved(p)} style={styles.checkbox} />
                <div style={styles.problemInfo}>
                  <a href={p.leetcodeUrl} target="_blank" rel="noreferrer" style={styles.problemTitle}>{p.title}</a>
                  <span style={styles.topicTag}>{p.topic}</span>
                </div>
                <span style={{ ...styles.diffBadge, color: diffColor[p.difficulty] }}>{p.difficulty}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { padding: '32px', maxWidth: '1000px', margin: '0 auto', fontFamily: 'sans-serif' },
  summaryRow: { display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '24px' },
  summaryCard: { background: '#fff', borderRadius: '8px', padding: '10px 16px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', minWidth: '130px' },
  summaryTopic: { fontSize: '0.8rem', color: '#64748b' },
  summaryCount: { fontWeight: 'bold', color: '#38bdf8', fontSize: '1.1rem' },
  filtersRow: { marginBottom: '20px' },
  filterLabel: { fontSize: '0.85rem', color: '#64748b', marginRight: '8px', fontWeight: '600' },
  chip: { border: 'none', padding: '4px 12px', borderRadius: '16px', cursor: 'pointer', fontSize: '0.8rem', margin: '2px', fontWeight: '500' },
  list: { display: 'flex', flexDirection: 'column', gap: '8px' },
  item: { display: 'flex', alignItems: 'center', gap: '14px', padding: '12px 16px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' },
  checkbox: { width: '18px', height: '18px', cursor: 'pointer' },
  problemInfo: { flex: 1, display: 'flex', alignItems: 'center', gap: '12px' },
  problemTitle: { color: '#1e293b', textDecoration: 'none', fontWeight: '500', fontSize: '0.95rem' },
  topicTag: { background: '#e0f2fe', color: '#0284c7', padding: '2px 8px', borderRadius: '10px', fontSize: '0.75rem' },
  diffBadge: { fontWeight: 'bold', fontSize: '0.8rem', minWidth: '60px', textAlign: 'right' },
  empty: { color: '#94a3b8', textAlign: 'center', padding: '40px 0' },
};
