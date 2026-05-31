import { Link } from 'react-router-dom';

const features = [
  { icon: '📋', title: 'Track Applications', desc: 'Log every company, role, and status. Never lose track of where you applied.', color: '#4f46e5' },
  { icon: '💻', title: 'Practice DSA', desc: '55+ curated problems from Neetcode 150. Build streaks, track topics.', color: '#7c3aed' },
  { icon: '📝', title: 'Revision Notes', desc: 'Write and organize your prep notes by topic. Access them any time.', color: '#0284c7' },
  { icon: '🔔', title: 'Smart Notifications', desc: 'In-app alerts for interviews, rounds, and milestones. Free forever.', color: '#059669' },
  { icon: '📧', title: 'Email Reminders', desc: 'Daily study reminders and weekly summaries. Premium only.', color: '#d97706' },
  { icon: '🔥', title: 'Streak Tracking', desc: 'Stay consistent with daily streaks for DSA practice and applications.', color: '#dc2626' },
];

export default function Landing() {
  return (
    <div style={s.page}>
      {/* Navbar-like header for landing */}
      <header style={s.header}>
        <div style={s.headerInner}>
          <div style={s.brand}>
            <div style={s.logoBox}><span style={s.logoText}>IT</span></div>
            <span style={s.brandName}>Interview Tracker</span>
          </div>
          <div style={s.headerLinks}>
            <Link to="/login" style={s.loginLink}>Login</Link>
            <Link to="/register" style={s.getStartedBtn}>Get Started Free</Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section style={s.hero}>
        <div style={s.heroBg} />
        <div style={s.heroContent}>
          <div style={s.heroBadge}>🚀 Built for QA → Dev switchers</div>
          <h1 style={s.heroTitle}>
            Land Your<br />
            <span style={s.heroGradient}>Dream Dev Job</span>
          </h1>
          <p style={s.heroSub}>
            Track every application, practice DSA problems, write revision notes,
            and get smart reminders — all in one place.
          </p>
          <div style={s.ctaRow}>
            <Link to="/register" style={s.ctaPrimary}>Start for Free →</Link>
            <Link to="/login" style={s.ctaSecondary}>Already have an account</Link>
          </div>
          <div style={s.heroStats}>
            <div style={s.heroStat}><strong>55+</strong><span>DSA Problems</span></div>
            <div style={s.statDivider} />
            <div style={s.heroStat}><strong>Free</strong><span>Core Features</span></div>
            <div style={s.statDivider} />
            <div style={s.heroStat}><strong>1-click</strong><span>Razorpay Premium</span></div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={s.features}>
        <div style={s.sectionTag}>Features</div>
        <h2 style={s.sectionTitle}>Everything you need to crack interviews</h2>
        <p style={s.sectionSub}>One platform to organize your entire job search journey</p>
        <div style={s.featureGrid}>
          {features.map(f => (
            <div key={f.title} style={s.featureCard}>
              <div style={{ ...s.featureIcon, background: f.color + '18', color: f.color }}>{f.icon}</div>
              <h3 style={s.featureTitle}>{f.title}</h3>
              <p style={s.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section style={s.pricing}>
        <div style={s.sectionTag}>Pricing</div>
        <h2 style={s.sectionTitle}>Simple, transparent pricing</h2>
        <p style={s.sectionSub}>Start free. Upgrade when you need more.</p>
        <div style={s.pricingGrid}>
          {/* Free */}
          <div style={s.pricingCard}>
            <div style={s.planLabel}>Free</div>
            <div style={s.planPrice}>₹0<span style={s.planPeriod}> forever</span></div>
            <ul style={s.planFeatures}>
              {['Track unlimited applications','DSA problem tracker','Prep notes','In-app notifications','Interview round tracking'].map(f => (
                <li key={f} style={s.planFeatureItem}><span style={s.checkGreen}>✓</span>{f}</li>
              ))}
              {['Email reminders','Weekly summary emails'].map(f => (
                <li key={f} style={{ ...s.planFeatureItem, opacity: 0.4 }}><span>✕</span>{f}</li>
              ))}
            </ul>
            <Link to="/register" style={s.planBtnSecondary}>Get Started Free</Link>
          </div>

          {/* Monthly */}
          <div style={s.pricingCard}>
            <div style={s.planLabel}>Monthly</div>
            <div style={s.planPrice}>₹199<span style={s.planPeriod}>/month</span></div>
            <ul style={s.planFeatures}>
              {['Everything in Free','Daily study reminder emails','Weekly progress summary','Interview round reminders'].map(f => (
                <li key={f} style={s.planFeatureItem}><span style={s.checkGreen}>✓</span>{f}</li>
              ))}
            </ul>
            <Link to="/register" style={s.planBtnPrimary}>Get Monthly</Link>
          </div>

          {/* Lifetime */}
          <div style={{ ...s.pricingCard, ...s.pricingCardFeatured }}>
            <div style={s.popularBadge}>Best Value</div>
            <div style={{ ...s.planLabel, color: '#fff' }}>Lifetime ⭐</div>
            <div style={{ ...s.planPrice, color: '#fff' }}>₹999<span style={{ ...s.planPeriod, color: 'rgba(255,255,255,0.7)' }}> once</span></div>
            <ul style={s.planFeatures}>
              {['Everything in Monthly','Pay once, use forever','All future features'].map(f => (
                <li key={f} style={{ ...s.planFeatureItem, color: 'rgba(255,255,255,0.9)' }}><span style={{ color: '#86efac' }}>✓</span>{f}</li>
              ))}
            </ul>
            <Link to="/register" style={s.planBtnWhite}>Get Lifetime Access</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={s.footer}>
        <p>© 2026 Interview Tracker · Built with ☕ for developers</p>
      </footer>
    </div>
  );
}

const s = {
  page: { display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#0b0d17', color: '#e2e8f0', fontFamily: "'Inter', sans-serif" },

  /* Header */
  header: { borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '0 24px' },
  headerInner: { maxWidth: 1200, margin: '0 auto', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  brand: { display: 'flex', alignItems: 'center', gap: 10 },
  logoBox: { width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  logoText: { color: '#fff', fontWeight: 800, fontSize: '0.85rem' },
  brandName: { color: '#f1f5f9', fontWeight: 700, fontSize: '1rem' },
  headerLinks: { display: 'flex', alignItems: 'center', gap: 12 },
  loginLink: { color: '#94a3b8', fontSize: '0.9rem', padding: '6px 12px' },
  getStartedBtn: { background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', color: '#fff', padding: '8px 18px', borderRadius: 8, fontSize: '0.875rem', fontWeight: 600, boxShadow: '0 2px 10px rgba(79,70,229,0.4)' },

  /* Hero */
  hero: { position: 'relative', padding: '100px 24px 80px', textAlign: 'center', overflow: 'hidden' },
  heroBg: {
    position: 'absolute', inset: 0, zIndex: 0,
    background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(79,70,229,0.25) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 80% 60%, rgba(124,58,237,0.15) 0%, transparent 60%)',
  },
  heroContent: { position: 'relative', zIndex: 1, maxWidth: 700, margin: '0 auto' },
  heroBadge: { display: 'inline-block', background: 'rgba(79,70,229,0.2)', border: '1px solid rgba(79,70,229,0.4)', color: '#a5b4fc', padding: '6px 16px', borderRadius: 99, fontSize: '0.8rem', fontWeight: 600, marginBottom: 24 },
  heroTitle: { fontSize: '3.8rem', fontWeight: 800, letterSpacing: '-2px', lineHeight: 1.1, color: '#f1f5f9', marginBottom: 20 },
  heroGradient: { background: 'linear-gradient(135deg,#818cf8,#a78bfa,#c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' },
  heroSub: { fontSize: '1.1rem', color: '#94a3b8', maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.7 },
  ctaRow: { display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 48 },
  ctaPrimary: { background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', color: '#fff', padding: '13px 28px', borderRadius: 10, fontWeight: 700, fontSize: '1rem', boxShadow: '0 4px 20px rgba(79,70,229,0.5)' },
  ctaSecondary: { color: '#64748b', padding: '13px 28px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)', fontSize: '0.95rem' },
  heroStats: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 32 },
  heroStat: { display: 'flex', flexDirection: 'column', gap: 2 },
  statDivider: { width: 1, height: 32, background: 'rgba(255,255,255,0.1)' },

  /* Features */
  features: { padding: '80px 24px', textAlign: 'center', background: '#0f1117' },
  sectionTag: { display: 'inline-block', background: 'rgba(79,70,229,0.2)', color: '#a5b4fc', padding: '4px 14px', borderRadius: 99, fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 },
  sectionTitle: { fontSize: '2rem', fontWeight: 800, color: '#f1f5f9', marginBottom: 12, letterSpacing: '-0.5px' },
  sectionSub: { color: '#64748b', fontSize: '1rem', marginBottom: 48 },
  featureGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto', textAlign: 'left' },
  featureCard: { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, padding: '24px', transition: 'border-color 200ms' },
  featureIcon: { width: 44, height: 44, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', marginBottom: 14 },
  featureTitle: { color: '#e2e8f0', fontWeight: 700, fontSize: '1rem', marginBottom: 8 },
  featureDesc: { color: '#64748b', fontSize: '0.875rem', lineHeight: 1.6 },

  /* Pricing */
  pricing: { padding: '80px 24px', textAlign: 'center', background: '#0b0d17' },
  pricingGrid: { display: 'flex', justifyContent: 'center', gap: 20, flexWrap: 'wrap', marginTop: 48 },
  pricingCard: { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: '32px 28px', minWidth: 240, maxWidth: 280, textAlign: 'left', position: 'relative' },
  pricingCardFeatured: { background: 'linear-gradient(135deg,#4338ca,#6d28d9)', border: '1px solid rgba(139,92,246,0.4)', boxShadow: '0 8px 32px rgba(79,70,229,0.4)' },
  popularBadge: { position: 'absolute', top: -12, right: 20, background: 'linear-gradient(135deg,#f59e0b,#d97706)', color: '#fff', padding: '4px 12px', borderRadius: 99, fontSize: '0.72rem', fontWeight: 700 },
  planLabel: { color: '#a5b4fc', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 },
  planPrice: { fontSize: '2.4rem', fontWeight: 800, color: '#f1f5f9', marginBottom: 24, letterSpacing: '-1px' },
  planPeriod: { fontSize: '1rem', color: '#64748b', fontWeight: 400 },
  planFeatures: { listStyle: 'none', padding: 0, margin: '0 0 28px', display: 'flex', flexDirection: 'column', gap: 10 },
  planFeatureItem: { display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.875rem', color: '#94a3b8' },
  checkGreen: { color: '#34d399', fontWeight: 700 },
  planBtnSecondary: { display: 'block', textAlign: 'center', background: 'rgba(79,70,229,0.15)', color: '#a5b4fc', border: '1px solid rgba(79,70,229,0.3)', padding: '12px', borderRadius: 8, fontWeight: 600, fontSize: '0.9rem' },
  planBtnPrimary: { display: 'block', textAlign: 'center', background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', color: '#fff', padding: '12px', borderRadius: 8, fontWeight: 600, fontSize: '0.9rem', boxShadow: '0 2px 10px rgba(79,70,229,0.4)' },
  planBtnWhite: { display: 'block', textAlign: 'center', background: 'rgba(255,255,255,0.15)', color: '#fff', border: '1px solid rgba(255,255,255,0.25)', padding: '12px', borderRadius: 8, fontWeight: 600, fontSize: '0.9rem' },

  footer: { padding: '32px 24px', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.06)', color: '#334155', fontSize: '0.85rem' },
};
