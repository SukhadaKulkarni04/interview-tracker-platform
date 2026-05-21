import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axiosInstance';

export default function Premium() {
  const { user } = useAuth();
  const [loading, setLoading] = useState('');

  const handleUpgrade = async (planType) => {
    setLoading(planType);
    try {
      const res = await api.post(`/api/payment/create-order?planType=${planType}`);
      const { orderId, amount, keyId } = res.data;

      // Load Razorpay JS if not already loaded
      if (!window.Razorpay) {
        await loadRazorpayScript();
      }

      const options = {
        key: keyId,
        amount: amount,
        currency: 'INR',
        name: 'Interview Tracker',
        description: planType === 'MONTHLY' ? 'Monthly Premium Plan' : 'Lifetime Premium Plan',
        order_id: orderId,
        handler: async (response) => {
          // Verify payment on backend
          await api.post('/api/payment/webhook', {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });
          alert('Payment successful! You are now a Premium member. Please log in again to see changes.');
        },
        prefill: {
          email: user?.email,
          name: user?.name,
        },
        theme: { color: '#38bdf8' },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      alert(err.response?.data?.error || 'Payment failed. Please try again.');
    } finally {
      setLoading('');
    }
  };

  const loadRazorpayScript = () => new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = resolve;
    document.body.appendChild(script);
  });

  if (user?.isPremium) {
    return (
      <div style={styles.page}>
        <div style={styles.alreadyPremium}>
          <div style={{ fontSize: '3rem' }}>⭐</div>
          <h2>You're already Premium!</h2>
          <p style={{ color: '#64748b' }}>You have access to all premium features including email reminders.</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Upgrade to Premium</h1>
      <p style={styles.sub}>Unlock email reminders and weekly summaries to stay on top of your job search.</p>

      <div style={styles.cards}>
        <div style={styles.card}>
          <h2>Monthly</h2>
          <div style={styles.price}>₹199 <span style={styles.period}>/month</span></div>
          <ul style={styles.features}>
            <li>✅ Daily study reminder emails</li>
            <li>✅ Interview round reminders</li>
            <li>✅ Weekly progress summary email</li>
            <li>✅ All free features</li>
          </ul>
          <button style={styles.btn} onClick={() => handleUpgrade('MONTHLY')} disabled={loading === 'MONTHLY'}>
            {loading === 'MONTHLY' ? 'Processing...' : 'Get Monthly — ₹199'}
          </button>
        </div>

        <div style={{ ...styles.card, borderColor: '#fbbf24', position: 'relative' }}>
          <div style={styles.popularBadge}>Best Value</div>
          <h2>Lifetime ⭐</h2>
          <div style={{ ...styles.price, color: '#d97706' }}>₹999 <span style={styles.period}>once</span></div>
          <ul style={styles.features}>
            <li>✅ Everything in Monthly</li>
            <li>✅ Pay once, use forever</li>
            <li>✅ All future features included</li>
          </ul>
          <button style={{ ...styles.btn, background: '#d97706' }} onClick={() => handleUpgrade('LIFETIME')} disabled={loading === 'LIFETIME'}>
            {loading === 'LIFETIME' ? 'Processing...' : 'Get Lifetime — ₹999'}
          </button>
        </div>
      </div>

      <p style={styles.note}>🔒 Payments are processed securely by Razorpay. We never store your card details.</p>
    </div>
  );
}

const styles = {
  page: { padding: '60px 32px', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif', textAlign: 'center' },
  title: { fontSize: '2.2rem', marginBottom: '8px' },
  sub: { color: '#64748b', marginBottom: '48px', fontSize: '1.05rem' },
  cards: { display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap', marginBottom: '32px' },
  card: { background: '#fff', border: '2px solid #e2e8f0', borderRadius: '16px', padding: '32px 28px', minWidth: '240px', maxWidth: '300px', textAlign: 'left', boxShadow: '0 4px 16px rgba(0,0,0,0.07)', position: 'relative' },
  price: { fontSize: '2.4rem', fontWeight: 'bold', color: '#0f172a', margin: '12px 0 20px' },
  period: { fontSize: '1rem', color: '#64748b' },
  features: { listStyle: 'none', padding: 0, marginBottom: '28px', color: '#475569', lineHeight: '2', fontSize: '0.9rem' },
  btn: { width: '100%', background: '#38bdf8', color: '#0f172a', border: 'none', padding: '14px', borderRadius: '8px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' },
  note: { color: '#94a3b8', fontSize: '0.85rem' },
  alreadyPremium: { textAlign: 'center', padding: '80px 0' },
  popularBadge: { position: 'absolute', top: '-12px', right: '20px', background: '#fbbf24', color: '#78350f', padding: '4px 12px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 'bold' },
};
