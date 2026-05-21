import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div style={styles.page}>
      <section style={styles.hero}>
        <h1 style={styles.title}>Land Your Dream Job.</h1>
        <p style={styles.subtitle}>
          Track every application, practice DSA problems, write revision notes, and get smart reminders — all in one place.
        </p>
        <div style={styles.ctaRow}>
          <Link to="/register" style={styles.ctaPrimary}>Get Started Free</Link>
          <Link to="/login" style={styles.ctaSecondary}>I already have an account</Link>
        </div>
      </section>

      <section style={styles.features}>
        {[
          { icon: '📋', title: 'Track Applications', desc: 'Log every company, role, and status. Never lose track of where you applied.' },
          { icon: '💻', title: 'Practice DSA', desc: '50+ curated problems from Neetcode 150. Mark solved, track topics, build streaks.' },
          { icon: '📝', title: 'Revision Notes', desc: 'Write and organize your prep notes by topic. Access them any time.' },
          { icon: '🔔', title: 'Smart Notifications', desc: 'In-app alerts for interviews, rounds, and milestones. Free for everyone.' },
          { icon: '📧', title: 'Email Reminders', desc: 'Daily study reminders and weekly summaries straight to your inbox. Premium only.' },
          { icon: '⭐', title: 'Premium Features', desc: 'Upgrade once for lifetime access. Pay via Razorpay — fast and secure.' },
        ].map((f) => (
          <div key={f.title} style={styles.card}>
            <div style={styles.cardIcon}>{f.icon}</div>
            <h3 style={styles.cardTitle}>{f.title}</h3>
            <p style={styles.cardDesc}>{f.desc}</p>
          </div>
        ))}
      </section>

      <section style={styles.pricing}>
        <h2 style={styles.sectionTitle}>Simple Pricing</h2>
        <div style={styles.pricingRow}>
          <div style={styles.pricingCard}>
            <h3>Free</h3>
            <p style={styles.price}>₹0</p>
            <ul style={styles.featureList}>
              <li>✅ Track unlimited applications</li>
              <li>✅ DSA problem tracker</li>
              <li>✅ Prep notes</li>
              <li>✅ In-app notifications</li>
              <li>❌ Email reminders</li>
              <li>❌ Weekly summary emails</li>
            </ul>
            <Link to="/register" style={styles.ctaPrimary}>Get Started</Link>
          </div>
          <div style={{ ...styles.pricingCard, borderColor: '#38bdf8' }}>
            <h3>Monthly</h3>
            <p style={styles.price}>₹199 <span style={styles.perMonth}>/month</span></p>
            <ul style={styles.featureList}>
              <li>✅ Everything in Free</li>
              <li>✅ Daily email reminders</li>
              <li>✅ Weekly summary emails</li>
            </ul>
            <Link to="/premium" style={styles.ctaPrimary}>Upgrade</Link>
          </div>
          <div style={{ ...styles.pricingCard, borderColor: '#fbbf24' }}>
            <h3>Lifetime ⭐</h3>
            <p style={styles.price}>₹999 <span style={styles.perMonth}>once</span></p>
            <ul style={styles.featureList}>
              <li>✅ Everything in Monthly</li>
              <li>✅ Pay once, use forever</li>
            </ul>
            <Link to="/premium" style={{ ...styles.ctaPrimary, background: '#d97706' }}>Get Lifetime</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

const styles = {
  page: { fontFamily: 'sans-serif', color: '#1e293b' },
  hero: { textAlign: 'center', padding: '80px 24px 60px', background: 'linear-gradient(135deg, #0f172a, #1e3a5f)' },
  title: { fontSize: '3rem', color: '#f8fafc', marginBottom: '16px' },
  subtitle: { fontSize: '1.2rem', color: '#94a3b8', maxWidth: '600px', margin: '0 auto 32px' },
  ctaRow: { display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' },
  ctaPrimary: { background: '#38bdf8', color: '#0f172a', padding: '12px 28px', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold' },
  ctaSecondary: { background: 'transparent', color: '#94a3b8', padding: '12px 28px', borderRadius: '8px', textDecoration: 'none', border: '1px solid #475569' },
  features: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px', padding: '60px 40px', background: '#f8fafc' },
  card: { background: '#fff', borderRadius: '12px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  cardIcon: { fontSize: '2rem', marginBottom: '12px' },
  cardTitle: { fontWeight: 'bold', marginBottom: '8px' },
  cardDesc: { color: '#64748b', fontSize: '0.9rem' },
  pricing: { padding: '60px 40px', textAlign: 'center', background: '#fff' },
  sectionTitle: { fontSize: '2rem', marginBottom: '32px' },
  pricingRow: { display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap' },
  pricingCard: { border: '2px solid #e2e8f0', borderRadius: '12px', padding: '32px 24px', minWidth: '220px', textAlign: 'left' },
  price: { fontSize: '2rem', fontWeight: 'bold', color: '#0f172a', margin: '8px 0 16px' },
  perMonth: { fontSize: '1rem', color: '#64748b' },
  featureList: { listStyle: 'none', padding: 0, marginBottom: '24px', color: '#475569', fontSize: '0.9rem', lineHeight: '2' },
};
