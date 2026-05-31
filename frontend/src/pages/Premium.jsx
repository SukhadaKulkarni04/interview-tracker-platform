import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axiosInstance';

const features = [
  { icon: '📧', text: 'Daily study reminder emails' },
  { icon: '📅', text: 'Interview round email reminders' },
  { icon: '📊', text: 'Weekly progress summary email' },
  { icon: '🔥', text: 'Streak milestone notifications' },
  { icon: '✅', text: 'All free features included' },
];

export default function Premium() {
  const { user } = useAuth();
  const [loading, setLoading] = useState('');

  const handleUpgrade = async (planType) => {
    setLoading(planType);
    try {
      const res = await api.post(`/api/payment/create-order?planType=${planType}`);
      const { orderId, amount, keyId } = res.data;
      if (!window.Razorpay) await loadRazorpayScript();
      const options = {
        key: keyId, amount, currency: 'INR',
        name: 'Interview Tracker',
        description: planType === 'MONTHLY' ? 'Monthly Premium Plan' : 'Lifetime Premium Plan',
        order_id: orderId,
        handler: async (response) => {
          await api.post('/api/payment/webhook', {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });
          alert('🎉 Payment successful! You are now a Premium member. Please log in again to see changes.');
        },
        prefill: { email: user?.email, name: user?.name },
        theme: { color: '#4f46e5' },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      alert(err.response?.data?.error || 'Payment failed. Please try again.');
    } finally { setLoading(''); }
  };

  const loadRazorpayScript = () => new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = resolve;
    document.body.appendChild(script);
  });

  if (user?.isPremium) {
    return (
      <div style={s.page}>
        <div style={s.alreadyCard}>
          <div style={s.alreadyIcon}>⭐</div>
          <h2 style={s.alreadyTitle}>You're Premium!</h2>
          <p style={s.alreadySub}>You have full access to all premium features including email reminders and weekly summaries.</p>
          <div style={s.alreadyFeatures}>
            {features.map(f => (
              <div key={f.text} style={s.featureRow}><span style={s.checkGreen}>✓</span>{f.icon} {f.text}</div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={s.page}>
      <div style={s.header}>
        <div style={s.headerBadge}>Premium</div>
        <h1 style={s.title}>Upgrade your prep game</h1>
        <p style={s.sub}>Get email reminders, weekly summaries, and stay consistent with your interview preparation.</p>
      </div>

      {/* Feature list */}
      <div style={s.featureCard}>
        <h3 style={s.featureCardTitle}>What you get with Premium</h3>
        <div style={s.featureGrid}>
          {features.map(f => (
            <div key={f.text} style={s.featureItem}>
              <div style={s.featureIconBox}>{f.icon}</div>
              <span style={s.featureText}>{f.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing cards */}
      <div style={s.pricingRow}>
        {/* Monthly */}
        <div style={s.pricingCard}>
          <div style={s.planLabel}>Monthly Plan</div>
          <div style={s.planPrice}>
            ₹199 <span style={s.planPeriod}>/month</span>
          </div>
          <p style={s.planNote}>Cancel anytime</p>
          <button style={s.planBtn} onClick={() => handleUpgrade('MONTHLY')} disabled={loading === 'MONTHLY'}>
            {loading === 'MONTHLY' ? (
              <span>Processing...</span>
            ) : (
              <span>Get Monthly — ₹199</span>
            )}
          </button>
        </div>

        {/* Lifetime */}
        <div style={{ ...s.pricingCard, ...s.pricingFeatured }}>
          <div style={s.bestValueBadge}>Best Value</div>
          <div style={{ ...s.planLabel, color: '#c7d2fe' }}>Lifetime Access ⭐</div>
          <div style={{ ...s.planPrice, color: '#fff' }}>
            ₹999 <span style={{ ...s.planPeriod, color: 'rgba(255,255,255,0.6)' }}>once</span>
          </div>
          <p style={{ ...s.planNote, color: 'rgba(255,255,255,0.6)' }}>Pay once, use forever</p>
          <button style={{ ...s.planBtn, background: 'rgba(255,255,255,0.15)', border: '1.5px solid rgba(255,255,255,0.25)', color: '#fff' }}
            onClick={() => handleUpgrade('LIFETIME')} disabled={loading === 'LIFETIME'}>
            {loading === 'LIFETIME' ? 'Processing...' : 'Get Lifetime — ₹999'}
          </button>
          <p style={s.savings}>Save ₹1,389 vs. monthly for a year!</p>
        </div>
      </div>

      <p style={s.secureNote}>
        🔒 Payments secured by <strong>Razorpay</strong>. We never store your card details.
      </p>
    </div>
  );
}

const s = {
  page: { padding: '48px 32px', maxWidth: 800, margin: '0 auto' },

  header: { textAlign: 'center', marginBottom: 40 },
  headerBadge: { display: 'inline-block', background: '#eef2ff', color: '#4f46e5', padding: '4px 14px', borderRadius: 99, fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 14 },
  title: { fontSize: '2.2rem', fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 10 },
  sub: { color: '#64748b', fontSize: '1rem', maxWidth: 500, margin: '0 auto', lineHeight: 1.6 },

  featureCard: { background: '#fff', border: '1px solid #f1f5f9', borderRadius: 16, padding: '24px 28px', marginBottom: 28, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' },
  featureCardTitle: { fontSize: '0.9rem', fontWeight: 700, color: '#374151', marginBottom: 16 },
  featureGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 },
  featureItem: { display: 'flex', alignItems: 'center', gap: 10 },
  featureIconBox: { width: 32, height: 32, borderRadius: 8, background: '#eef2ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0 },
  featureText: { color: '#374151', fontSize: '0.875rem' },

  pricingRow: { display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 24 },
  pricingCard: { background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 16, padding: '28px 24px', minWidth: 240, maxWidth: 280, flex: 1, position: 'relative' },
  pricingFeatured: { background: 'linear-gradient(135deg,#312e81,#4c1d95)', border: '1.5px solid #6d28d9', boxShadow: '0 8px 32px rgba(79,70,229,0.3)' },
  bestValueBadge: { position: 'absolute', top: -12, right: 20, background: 'linear-gradient(135deg,#f59e0b,#d97706)', color: '#fff', padding: '4px 12px', borderRadius: 99, fontSize: '0.72rem', fontWeight: 700 },
  planLabel: { color: '#64748b', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 },
  planPrice: { fontSize: '2.4rem', fontWeight: 800, color: '#0f172a', letterSpacing: '-1px', marginBottom: 4 },
  planPeriod: { fontSize: '1rem', color: '#94a3b8', fontWeight: 400 },
  planNote: { color: '#94a3b8', fontSize: '0.78rem', marginBottom: 20 },
  planBtn: { width: '100%', padding: '12px', borderRadius: 8, border: 'none', background: 'linear-gradient(135deg,#4f46e5,#7c3aed)', color: '#fff', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', boxShadow: '0 2px 8px rgba(79,70,229,0.3)', transition: 'opacity 180ms' },
  savings: { textAlign: 'center', color: '#a5b4fc', fontSize: '0.75rem', marginTop: 12 },

  secureNote: { textAlign: 'center', color: '#94a3b8', fontSize: '0.82rem' },

  alreadyCard: { background: 'linear-gradient(135deg,#1e1b4b,#2d1f6e)', borderRadius: 20, padding: '48px 40px', textAlign: 'center', color: '#fff', maxWidth: 500, margin: '0 auto' },
  alreadyIcon: { fontSize: '3rem', marginBottom: 16 },
  alreadyTitle: { fontSize: '1.8rem', fontWeight: 800, marginBottom: 10, color: '#fff' },
  alreadySub: { color: '#a5b4fc', marginBottom: 28, lineHeight: 1.6 },
  alreadyFeatures: { display: 'flex', flexDirection: 'column', gap: 10, textAlign: 'left' },
  featureRow: { display: 'flex', alignItems: 'center', gap: 10, color: '#c7d2fe', fontSize: '0.9rem', background: 'rgba(255,255,255,0.07)', padding: '10px 14px', borderRadius: 8 },
  checkGreen: { color: '#34d399', fontWeight: 700, marginRight: 2 },
};
