import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { resourceAPI } from '../services/api';

export default function Home() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    resourceAPI.getStats()
      .then(res => setStats(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={styles.container}>
      <section style={styles.hero}>
        <h1 style={styles.title}>Find Healthcare Resources Near You</h1>
        <p style={styles.subtitle}>
          Connecting underserved communities with hospitals, clinics, pharmacies, and health services across South Africa.
        </p>
        <div style={styles.buttons}>
          <Link to="/resources" style={styles.primaryBtn}>Browse Resources</Link>
          <Link to="/map" style={styles.secondaryBtn}>View Map</Link>
        </div>
      </section>

      {!loading && stats && (
        <section style={styles.statsSection}>
          <h2 style={styles.sectionTitle}>By the Numbers</h2>
          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <h3 style={styles.statNumber}>{stats.byType?.reduce((sum, t) => sum + t.count, 0) || 0}</h3>
              <p style={styles.statLabel}>Total Resources</p>
            </div>
            <div style={styles.statCard}>
              <h3 style={styles.statNumber}>{stats.byType?.length || 0}</h3>
              <p style={styles.statLabel}>Resource Types</p>
            </div>
            <div style={styles.statCard}>
              <h3 style={styles.statNumber}>{stats.byCity?.length || 0}</h3>
              <p style={styles.statLabel}>Cities Covered</p>
            </div>
            <div style={styles.statCard}>
              <h3 style={styles.statNumber}>{stats.byCategory?.length || 0}</h3>
              <p style={styles.statLabel}>Categories</p>
            </div>
          </div>
        </section>
      )}

      <section style={styles.featuresSection}>
        <h2 style={styles.sectionTitle}>How It Works</h2>
        <div style={styles.featuresGrid}>
          <div style={styles.featureCard}>
            <span style={styles.featureIcon}>🔍</span>
            <h3>Search</h3>
            <p>Find healthcare resources by name, type, category, or location.</p>
          </div>
          <div style={styles.featureCard}>
            <span style={styles.featureIcon}>📍</span>
            <h3>Nearby</h3>
            <p>Locate resources near you with geolocation-based search.</p>
          </div>
          <div style={styles.featureCard}>
            <span style={styles.featureIcon}>📝</span>
            <h3>Report</h3>
            <p>Help keep data accurate by reporting outdated or incorrect information.</p>
          </div>
          <div style={styles.featureCard}>
            <span style={styles.featureIcon}>♿</span>
            <h3>Accessible</h3>
            <p>Filter resources by accessibility features, free services, and insurance.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

const styles = {
  container: { maxWidth: '1200px', margin: '0 auto', padding: '0 24px' },
  hero: { textAlign: 'center', padding: '80px 0 60px' },
  title: { fontSize: '48px', fontWeight: 800, color: '#0f172a', marginBottom: '16px', lineHeight: 1.2 },
  subtitle: { fontSize: '20px', color: '#64748b', maxWidth: '600px', margin: '0 auto 32px' },
  buttons: { display: 'flex', gap: '16px', justifyContent: 'center' },
  primaryBtn: { display: 'inline-block', background: '#0ea5e9', color: '#fff', padding: '14px 32px', borderRadius: '8px', textDecoration: 'none', fontWeight: 600, fontSize: '16px' },
  secondaryBtn: { display: 'inline-block', background: '#fff', color: '#0ea5e9', border: '2px solid #0ea5e9', padding: '14px 32px', borderRadius: '8px', textDecoration: 'none', fontWeight: 600, fontSize: '16px' },
  statsSection: { padding: '60px 0' },
  sectionTitle: { fontSize: '32px', fontWeight: 700, textAlign: 'center', marginBottom: '40px', color: '#0f172a' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' },
  statCard: { background: '#fff', padding: '32px', borderRadius: '12px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  statNumber: { fontSize: '36px', fontWeight: 800, color: '#0ea5e9', margin: '0 0 8px' },
  statLabel: { fontSize: '16px', color: '#64748b', margin: 0 },
  featuresSection: { padding: '60px 0' },
  featuresGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' },
  featureCard: { background: '#fff', padding: '32px', borderRadius: '12px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  featureIcon: { fontSize: '40px', display: 'block', marginBottom: '16px' },
};