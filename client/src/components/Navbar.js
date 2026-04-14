import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>🏥 HealthTrack SA</Link>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/resources" style={styles.link}>Resources</Link>
        <Link to="/map" style={styles.link}>Map</Link>
        {user ? (
          <>
            {['admin', 'coordinator'].includes(user.role) && (
              <Link to="/dashboard" style={styles.link}>Dashboard</Link>
            )}
            <span style={styles.user}>Hi, {user.name?.split(' ')[0]}</span>
            <button onClick={logout} style={styles.logoutBtn}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: { position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 24px', height: '64px', background: '#0f172a', color: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' },
  logo: { fontSize: '20px', fontWeight: 700, color: '#38bdf8', textDecoration: 'none' },
  links: { display: 'flex', alignItems: 'center', gap: '16px' },
  link: { color: '#e2e8f0', textDecoration: 'none', fontSize: '14px', fontWeight: 500 },
  user: { color: '#94a3b8', fontSize: '14px' },
  logoutBtn: { background: 'none', border: '1px solid #ef4444', color: '#ef4444', padding: '4px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' },
};