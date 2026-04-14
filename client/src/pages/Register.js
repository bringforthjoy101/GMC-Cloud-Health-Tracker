import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      setError(err || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Create Account</h1>
        <p style={styles.subtitle}>Join HealthTrack SA</p>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Full Name</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} required style={styles.input} />
          <label style={styles.label}>Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required style={styles.input} />
          <label style={styles.label}>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={8} style={styles.input} />
          <button type="submit" disabled={loading} style={styles.button}>{loading ? 'Creating account...' : 'Register'}</button>
        </form>
        <p style={styles.footer}>Already have an account? <a href="/login" style={styles.link}>Sign in</a></p>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  card: { background: '#fff', padding: '40px', borderRadius: '16px', boxShadow: '0 4px 24px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' },
  title: { fontSize: '28px', fontWeight: 700, color: '#0f172a', margin: '0 0 8px', textAlign: 'center' },
  subtitle: { fontSize: '16px', color: '#64748b', margin: '0 0 24px', textAlign: 'center' },
  error: { background: '#fef2f2', color: '#dc2626', padding: '10px', borderRadius: '8px', fontSize: '14px', marginBottom: '16px', textAlign: 'center' },
  label: { display: 'block', fontSize: '14px', fontWeight: 500, color: '#475569', marginBottom: '6px' },
  input: { width: '100%', padding: '12px 14px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '15px', marginBottom: '16px', boxSizing: 'border-box' },
  button: { width: '100%', padding: '14px', background: '#0ea5e9', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 600, cursor: 'pointer' },
  footer: { textAlign: 'center', fontSize: '14px', color: '#64748b', marginTop: '20px' },
  link: { color: '#0ea5e9', textDecoration: 'none', fontWeight: 500 },
};