import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { resourceAPI } from '../services/api';
import { useAuth } from '../hooks/useAuth';

export default function ResourceDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    resourceAPI.getById(id)
      .then(res => setResource(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p style={{ textAlign: 'center', padding: '40px' }}>Loading...</p>;
  if (!resource) return <p style={{ textAlign: 'center', padding: '40px' }}>Resource not found.</p>;

  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  return (
    <div style={styles.container}>
      <Link to="/resources" style={styles.backLink}>← Back to Resources</Link>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>{resource.name}</h1>
          <span style={styles.typeBadge}>{resource.type}</span>
          {resource.isVerified && <span style={styles.verifiedBadge}>✓ Verified</span>}
        </div>
      </div>

      <div style={styles.grid}>
        <div style={styles.main}>
          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>About</h2>
            <p style={styles.description}>{resource.description || 'No description available.'}</p>
            <p style={styles.category}>Category: {resource.category}</p>
            {resource.services?.length > 0 && (
              <div style={styles.services}>
                <h3>Services</h3>
                <div style={styles.tagList}>{resource.services.map((s, i) => <span key={i} style={styles.tag}>{s}</span>)}</div>
              </div>
            )}
          </section>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Accessibility</h2>
            <ul style={styles.accessList}>
              <li>{resource.accessibility?.wheelchairAccessible ? '✅' : '❌'} Wheelchair Accessible</li>
              <li>{resource.accessibility?.signLanguageAvailable ? '✅' : '❌'} Sign Language Available</li>
              <li>{resource.accessibility?.publicTransportNearby ? '✅' : '❌'} Public Transport Nearby</li>
            </ul>
          </section>
        </div>

        <div style={styles.sidebar}>
          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Location</h2>
            <p>{resource.address?.street}</p>
            <p>{resource.address?.city}, {resource.address?.state}</p>
            <p>{resource.address?.zipCode}</p>
          </section>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Contact</h2>
            {resource.contact?.phone && <p>📞 {resource.contact.phone}</p>}
            {resource.contact?.email && <p>✉️ {resource.contact.email}</p>}
            {resource.contact?.website && <p>🌐 <a href={resource.contact.website}>{resource.contact.website}</a></p>}
          </section>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Hours</h2>
            {days.map(day => {
              const hours = resource.operatingHours?.[day];
              return <p key={day} style={styles.hoursRow}><strong>{day}</strong>: {hours?.open ? `${hours.open} - ${hours.close}` : 'Closed'}</p>;
            })}
          </section>

          <div style={styles.meta}>
            {resource.isFree && <span style={styles.freeTag}>Free Service</span>}
            {resource.acceptsInsurance && <span style={styles.insuranceTag}>Accepts Insurance</span>}
            <p style={styles.capacity}>Capacity: <strong>{resource.capacity}</strong></p>
          </div>

          {user && <Link to={`/report/${id}`} style={styles.reportBtn}>⚠️ Report Issue</Link>}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: '1200px', margin: '0 auto', padding: '24px' },
  backLink: { display: 'inline-block', marginBottom: '20px', color: '#0ea5e9', textDecoration: 'none', fontSize: '14px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' },
  title: { fontSize: '32px', fontWeight: 700, color: '#0f172a', margin: '0 0 12px' },
  typeBadge: { background: '#e0f2fe', color: '#0369a1', padding: '4px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: 600 },
  verifiedBadge: { background: '#dcfce7', color: '#166534', padding: '4px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: 600, marginLeft: '8px' },
  grid: { display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' },
  main: {},
  sidebar: {},
  section: { background: '#fff', padding: '24px', borderRadius: '12px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  sectionTitle: { fontSize: '20px', fontWeight: 600, color: '#0f172a', margin: '0 0 12px' },
  description: { fontSize: '16px', color: '#475569', lineHeight: 1.6, margin: '0 0 12px' },
  category: { fontSize: '14px', color: '#0ea5e9', fontWeight: 500 },
  services: { marginTop: '16px' },
  tagList: { display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' },
  tag: { background: '#f1f5f9', color: '#475569', padding: '4px 10px', borderRadius: '6px', fontSize: '13px' },
  accessList: { listStyle: 'none', padding: 0, fontSize: '15px', color: '#475569' },
  hoursRow: { fontSize: '14px', color: '#475569', margin: '4px 0' },
  meta: { marginBottom: '16px' },
  freeTag: { display: 'inline-block', background: '#dcfce7', color: '#166534', padding: '4px 10px', borderRadius: '6px', fontSize: '13px', fontWeight: 600, marginRight: '8px' },
  insuranceTag: { display: 'inline-block', background: '#e0f2fe', color: '#0369a1', padding: '4px 10px', borderRadius: '6px', fontSize: '13px', fontWeight: 600 },
  capacity: { fontSize: '14px', color: '#64748b', marginTop: '8px' },
  reportBtn: { display: 'block', background: '#fef3c7', color: '#92400e', padding: '10px 16px', borderRadius: '8px', textDecoration: 'none', textAlign: 'center', fontSize: '14px', fontWeight: 500 },
};