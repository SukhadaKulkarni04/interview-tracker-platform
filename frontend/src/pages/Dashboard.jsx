import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axiosInstance';
import notifApi from '../api/notificationApi';
import { useAuth } from '../context/AuthContext';

const statusColors = {
  APPLIED: { bg: '#eff6ff', color: '#2563eb', border: '#bfdbfe' },
  SHORTLISTED: { bg: '#f0fdf4', color: '#16a34a', border: '#bbf7d0' },
  INTERVIEW_SCHEDULED: { bg: '#fdf4ff', color: '#9333ea', border: '#e9d5ff' },
  OFFERED: { bg: '#ecfdf5', color: '#059669', border: '#6ee7b7' },
  REJECTED: { bg: '#fef2f2', color: '#dc2626', border: '#fecaca' },
};

export default function Dashboard() {
  const { user } = useAuth();
  const [interviews, setInterviews] = useState([]);
  const [dsaSummary, setDsaSummary] = useState([]);
  const [streaks, setStreaks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [intRes, dsaRes] = await Promise.all([
          api.get('/api/interviews'),
          api.get('/api/dsa/progress'),
        ]);
        setInterviews(intRes.data);
        setDsaSummary(dsaRes.data);
        if (user?.id) {
          const streakRes = await notifApi.get(`/api/streaks/${user.id}`);
          setStreaks(streakRes.data);
        }
      } catch { /* silently continue */ }
      finally { setLoading(false); }
    };
    load();
  }, [user]);

  const sc = interviews.reduce((acc, i) => { acc[i.status] = (acc[i.status] || 0) + 1; return acc; }, {});
  const totalSolved = dsaSummary.reduce((sum, t) => sum + Number(t.solvedCount), 0);
  const dsaStreak = streaks.find(s => s.streakType === 'DSA');

  if (loading) return (
    <div style={s.loadingPage}>
      <div style={s.loadingSpinner} />
      <p>Loading your dashboard...</p>
    </div>
  );

  return (
    <div style={s.page}>
      {/* Header */}
      <div style={s.pageHeader}>
        <div>
          <h1 style={s.greeting}>Good {getTimeOfDay()}, {user?.name?.split(' ')[0]} 👋</h1>
          <p style={s.greetingSub}>Here's your interview prep overview</p>
        </div>
        {!user?.isPremium && (
          <Link to="/premium" style={s.upgradeBanner}>
            ⭐ Upgrade to Premium for email reminders →
          </Link>
        )}
      </div>

      {/* Stats */}
      <div style={s.statsGrid}>
        <StatCard icon="📁" label="Total Applications" value={interviews.length} sub="applications tracked" color="#4f46e5" link="/interviews" />
        <StatCard icon="🗓" label="Interviews Scheduled" value={sc.INTERVIEW_SCHEDULED || 0} sub="coming up" color="#7c3aed" link="/interviews?status=INTERVIEW_SCHEDULED" />
        <StatCard icon="🎉" label="Offers Received" value={sc.OFFERED || 0} sub="offers in hand" color="#059669" link="/interviews?status=OFFERED" />
        <StatCard icon="💻" label="DSA Solved" value={totalSolved} sub="problems solved" color="#d97706" link="/dsa" />
        <StatCard icon="🔥" label="Current Streak" value={`${dsaStreak?.currentCount || 0} days`} sub={`best: ${dsaStreak?.longestCount || 0} days`} color="#dc2626" link="/dsa" />
      </div>

      <div style={s.twoCol}>
        {/* Recent Applications */}
        <div style={s.card}>
          <div style={s.cardHeader}>
            <h2 style={s.cardTitle}>Recent Applications</h2>
            <Link to="/interviews" style={s.viewAll}>View all →</Link>
          </div>
          {interviews.length === 0 ? (
            <div style={s.emptyState}>
              <div style={s.emptyIcon}>📋</div>
              <p>No applications yet.</p>
              <Link to="/interviews" style={s.emptyLink}>Add your first one →</Link>
            </div>
          ) : (
            <div style={s.list}>
              {interviews.slice(0, 6).map(i => {
                const sc2 = statusColors[i.status] || statusColors.APPLIED;
                return (
                  <Link key={i.id} to={`/interviews/${i.id}`} style={s.listItem}>
                    <div style={s.companyInitial}>{i.companyName.charAt(0)}</div>
                    <div style={s.listItemContent}>
                      <span style={s.company}>{i.companyName}</span>
                      <span style={s.role}>{i.role}</span>
                    </div>
                    <span style={{ ...s.statusBadge, background: sc2.bg, color: sc2.color, border: `1px solid ${sc2.border}` }}>
                      {i.status.replace('_', ' ')}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* DSA Progress */}
        <div style={s.card}>
          <div style={s.cardHeader}>
            <h2 style={s.cardTitle}>DSA Progress</h2>
            <Link to="/dsa" style={s.viewAll}>Practice →</Link>
          </div>
          {dsaSummary.length === 0 ? (
            <div style={s.emptyState}>
              <div style={s.emptyIcon}>💻</div>
              <p>No DSA progress yet.</p>
              <Link to="/dsa" style={s.emptyLink}>Start solving problems →</Link>
            </div>
          ) : (
            <div style={s.topicList}>
              {dsaSummary.map(t => {
                const pct = Math.min(100, Math.round((t.solvedCount / (t.totalCount || 10)) * 100));
                return (
                  <div key={t.topic} style={s.topicItem}>
                    <div style={s.topicRow}>
                      <span style={s.topicName}>{t.topic}</span>
                      <span style={s.topicCount}>{t.solvedCount} solved</span>
                    </div>
                    <div style={s.progressBar}>
                      <div style={{ ...s.progressFill, width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, sub, color, link }) {
  return (
    <Link to={link} style={s.statCard}>
      <div style={{ ...s.statIcon, background: color + '15', color }}>
        <span style={{ fontSize: '1.3rem' }}>{icon}</span>
      </div>
      <div style={{ ...s.statValue, color }}>{value}</div>
      <div style={s.statLabel}>{label}</div>
      <div style={s.statSub}>{sub}</div>
    </Link>
  );
}

function getTimeOfDay() {
  const h = new Date().getHours();
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  return 'evening';
}

const s = {
  page: { padding: '32px', maxWidth: 1100, margin: '0 auto' },
  loadingPage: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', gap: 16, color: '#64748b' },
  loadingSpinner: { width: 36, height: 36, border: '3px solid #e2e8f0', borderTopColor: '#4f46e5', borderRadius: '50%', animation: 'spin 0.8s linear infinite' },

  pageHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28, flexWrap: 'wrap', gap: 12 },
  greeting: { fontSize: '1.7rem', fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 4 },
  greetingSub: { color: '#64748b', fontSize: '0.9rem' },
  upgradeBanner: { background: 'linear-gradient(135deg,#fef3c7,#fde68a)', color: '#92400e', padding: '10px 18px', borderRadius: 8, fontSize: '0.82rem', fontWeight: 600, border: '1px solid #fcd34d', textDecoration: 'none' },

  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginBottom: 24 },
  statCard: { background: '#fff', borderRadius: 14, padding: '20px 18px', textDecoration: 'none', border: '1px solid #f1f5f9', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', gap: 4, transition: 'box-shadow 180ms, transform 180ms' },
  statIcon: { width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  statValue: { fontSize: '1.7rem', fontWeight: 800, letterSpacing: '-0.5px' },
  statLabel: { color: '#374151', fontSize: '0.82rem', fontWeight: 600 },
  statSub: { color: '#94a3b8', fontSize: '0.75rem' },

  twoCol: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 },
  card: { background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #f1f5f9', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  cardTitle: { fontSize: '1rem', fontWeight: 700, color: '#0f172a' },
  viewAll: { color: '#4f46e5', fontSize: '0.82rem', fontWeight: 600, textDecoration: 'none' },

  list: { display: 'flex', flexDirection: 'column', gap: 6 },
  listItem: { display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 8, background: '#fafafa', border: '1px solid #f1f5f9', textDecoration: 'none', color: '#0f172a', transition: 'background 180ms' },
  companyInitial: { width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', color: '#fff', fontWeight: 700, fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  listItemContent: { flex: 1, display: 'flex', flexDirection: 'column', gap: 1, minWidth: 0 },
  company: { fontWeight: 600, fontSize: '0.875rem', color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
  role: { color: '#64748b', fontSize: '0.78rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
  statusBadge: { padding: '2px 8px', borderRadius: 99, fontSize: '0.7rem', fontWeight: 600, whiteSpace: 'nowrap', flexShrink: 0 },

  emptyState: { textAlign: 'center', padding: '32px 0', color: '#94a3b8' },
  emptyIcon: { fontSize: '2rem', marginBottom: 8 },
  emptyLink: { color: '#4f46e5', fontSize: '0.875rem', fontWeight: 600 },

  topicList: { display: 'flex', flexDirection: 'column', gap: 12 },
  topicItem: { display: 'flex', flexDirection: 'column', gap: 6 },
  topicRow: { display: 'flex', justifyContent: 'space-between' },
  topicName: { fontSize: '0.82rem', fontWeight: 600, color: '#334155' },
  topicCount: { fontSize: '0.78rem', color: '#4f46e5', fontWeight: 600 },
  progressBar: { height: 6, background: '#f1f5f9', borderRadius: 99, overflow: 'hidden' },
  progressFill: { height: '100%', background: 'linear-gradient(90deg,#4f46e5,#7c3aed)', borderRadius: 99, transition: 'width 600ms ease' },
};
