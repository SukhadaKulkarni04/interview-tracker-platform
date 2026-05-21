import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axiosInstance';
import notifApi from '../api/notificationApi';
import { useAuth } from '../context/AuthContext';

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
      } catch {
        // Silently continue if any request fails
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  const statusCounts = interviews.reduce((acc, i) => {
    acc[i.status] = (acc[i.status] || 0) + 1;
    return acc;
  }, {});

  const totalSolved = dsaSummary.reduce((sum, t) => sum + Number(t.solvedCount), 0);
  const dsaStreak = streaks.find(s => s.streakType === 'DSA');

  if (loading) return <div style={styles.loading}>Loading dashboard...</div>;

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>Welcome back, {user?.name} 👋</h1>

      <div style={styles.statsGrid}>
        <StatCard label="Total Applications" value={interviews.length} color="#38bdf8" link="/interviews" />
        <StatCard label="Interviews Scheduled" value={statusCounts.INTERVIEW_SCHEDULED || 0} color="#a78bfa" link="/interviews?status=INTERVIEW_SCHEDULED" />
        <StatCard label="Offers Received" value={statusCounts.OFFERED || 0} color="#34d399" link="/interviews?status=OFFERED" />
        <StatCard label="DSA Problems Solved" value={totalSolved} color="#fbbf24" link="/dsa" />
        <StatCard label="DSA Streak" value={`${dsaStreak?.currentCount || 0} days 🔥`} color="#f87171" link="/dsa" />
      </div>

      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2>Recent Applications</h2>
          <Link to="/interviews" style={styles.viewAll}>View all →</Link>
        </div>
        {interviews.length === 0 ? (
          <p style={styles.empty}>No applications yet. <Link to="/interviews">Add your first one!</Link></p>
        ) : (
          <div style={styles.list}>
            {interviews.slice(0, 5).map(i => (
              <Link key={i.id} to={`/interviews/${i.id}`} style={styles.listItem}>
                <span style={styles.company}>{i.companyName}</span>
                <span style={styles.role}>{i.role}</span>
                <span style={{ ...styles.badge, background: statusColor(i.status) }}>{i.status}</span>
              </Link>
            ))}
          </div>
        )}
      </div>

      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2>DSA Progress by Topic</h2>
          <Link to="/dsa" style={styles.viewAll}>Go to DSA →</Link>
        </div>
        {dsaSummary.length === 0 ? (
          <p style={styles.empty}>No DSA progress yet. <Link to="/dsa">Start solving!</Link></p>
        ) : (
          <div style={styles.topicGrid}>
            {dsaSummary.map(t => (
              <div key={t.topic} style={styles.topicCard}>
                <span style={styles.topicName}>{t.topic}</span>
                <span style={styles.topicCount}>{t.solvedCount} solved</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, color, link }) {
  return (
    <Link to={link} style={{ ...styles.statCard, borderTop: `4px solid ${color}` }}>
      <div style={{ ...styles.statValue, color }}>{value}</div>
      <div style={styles.statLabel}>{label}</div>
    </Link>
  );
}

const statusColor = (s) => ({ APPLIED: '#94a3b8', SHORTLISTED: '#60a5fa', INTERVIEW_SCHEDULED: '#a78bfa', OFFERED: '#34d399', REJECTED: '#f87171' }[s] || '#94a3b8');

const styles = {
  page: { padding: '32px', maxWidth: '1100px', margin: '0 auto', fontFamily: 'sans-serif' },
  loading: { padding: '60px', textAlign: 'center', color: '#64748b' },
  heading: { fontSize: '1.8rem', marginBottom: '24px' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '32px' },
  statCard: { background: '#fff', borderRadius: '10px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', textDecoration: 'none' },
  statValue: { fontSize: '2rem', fontWeight: 'bold' },
  statLabel: { color: '#64748b', fontSize: '0.85rem', marginTop: '4px' },
  section: { background: '#fff', borderRadius: '10px', padding: '24px', marginBottom: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  sectionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' },
  viewAll: { color: '#38bdf8', textDecoration: 'none', fontSize: '0.9rem' },
  list: { display: 'flex', flexDirection: 'column', gap: '8px' },
  listItem: { display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: '#f8fafc', borderRadius: '8px', textDecoration: 'none', color: '#1e293b' },
  company: { fontWeight: '600', flex: 1 },
  role: { color: '#64748b', flex: 1, fontSize: '0.9rem' },
  badge: { color: '#fff', padding: '2px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '600' },
  empty: { color: '#94a3b8', fontSize: '0.95rem' },
  topicGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px' },
  topicCard: { background: '#f0f9ff', borderRadius: '8px', padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  topicName: { fontSize: '0.9rem', fontWeight: '600' },
  topicCount: { color: '#38bdf8', fontWeight: 'bold' },
};
