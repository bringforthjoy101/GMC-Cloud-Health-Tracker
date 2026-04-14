import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { resourceAPI } from '../services/api';

const RESOURCE_TYPES = [
  { value: '', label: 'All Types' },
  { value: 'hospital', label: 'Hospital' },
  { value: 'clinic', label: 'Clinic' },
  { value: 'pharmacy', label: 'Pharmacy' },
  { value: 'lab', label: 'Laboratory' },
  { value: 'ambulance', label: 'Ambulance' },
  { value: 'blood_bank', label: 'Blood Bank' },
  { value: 'mental_health', label: 'Mental Health' },
  { value: 'rehab', label: 'Rehabilitation' },
];

const CATEGORIES = [
  { value: '', label: 'All Categories' },
  { value: 'primary_care', label: 'Primary Care' },
  { value: 'emergency', label: 'Emergency' },
  { value: 'specialist', label: 'Specialist' },
  { value: 'dental', label: 'Dental' },
  { value: 'maternal', label: 'Maternal' },
  { value: 'pediatric', label: 'Pediatric' },
  { value: 'mental_health', label: 'Mental Health' },
  { value: 'community', label: 'Community' },
];

export default function Resources() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: '', type: '', category: '', city: '', isFree: false, page: 1 });
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);

  useEffect(() => {
    fetchResources();
  }, [filters]);

  const fetchResources = async () => {
    setLoading(true);
    try {
      const params = { ...filters, isFree: filters.isFree ? 'true' : undefined };
      Object.keys(params).forEach(k => { if (!params[k]) delete params[k]; });
      const res = await resourceAPI.getAll(params);
      setResources(res.data.data);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } catch (err) {
      console.error('Failed to fetch resources:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
  };

  const typeLabel = (type) => RESOURCE_TYPES.find(t => t.value === type)?.label || type;
  const categoryLabel = (cat) => CATEGORIES.find(c => c.value === cat)?.label || cat;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Healthcare Resources</h1>

      <div style={styles.filterBar}>
        <input type="text" placeholder="Search resources..." value={filters.search}
          onChange={e => handleFilterChange('search', e.target.value)} style={styles.searchInput} />
        <select value={filters.type} onChange={e => handleFilterChange('type', e.target.value)} style={styles.select}>
          {RESOURCE_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
        <select value={filters.category} onChange={e => handleFilterChange('category', e.target.value)} style={styles.select}>
          {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
        <input type="text" placeholder="City" value={filters.city}
          onChange={e => handleFilterChange('city', e.target.value)} style={styles.cityInput} />
        <label style={styles.checkboxLabel}>
          <input type="checkbox" checked={filters.isFree}
            onChange={e => handleFilterChange('isFree', e.target.checked)} /> Free only
        </label>
      </div>

      <p style={styles.resultCount}>{total} resource{total !== 1 ? 's' : ''} found</p>

      {loading ? (
        <p style={styles.loading}>Loading...</p>
      ) : resources.length === 0 ? (
        <p style={styles.empty}>No resources found matching your criteria.</p>
      ) : (
        <div style={styles.grid}>
          {resources.map(r => (
            <Link to={`/resources/${r._id}`} key={r._id} style={styles.cardLink}>
              <div style={styles.card}>
                <div style={styles.cardHeader}>
                  <span style={styles.typeBadge}>{typeLabel(r.type)}</span>
                  {r.isVerified && <span style={styles.verifiedBadge}>✓ Verified</span>}
                </div>
                <h3 style={styles.cardTitle}>{r.name}</h3>
                <p style={styles.cardCategory}>{categoryLabel(r.category)}</p>
                <p style={styles.cardLocation}>📍 {r.address?.city}, {r.address?.state}</p>
                <div style={styles.cardMeta}>
                  {r.isFree && <span style={styles.freeTag}>Free</span>}
                  {r.contact?.phone && <span style={styles.phone}>📞 {r.contact.phone}</span>}
                  {r.averageRating > 0 && <span style={styles.rating}>⭐ {r.averageRating.toFixed(1)}</span>}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {pages > 1 && (
        <div style={styles.pagination}>
          <button disabled={filters.page <= 1} onClick={() => handleFilterChange('page', filters.page - 1)} style={styles.pageBtn}>Previous</button>
          <span style={styles.pageInfo}>Page {filters.page} of {pages}</span>
          <button disabled={filters.page >= pages} onClick={() => handleFilterChange('page', filters.page + 1)} style={styles.pageBtn}>Next</button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth: '1200px', margin: '0 auto', padding: '24px' },
  title: { fontSize: '32px', fontWeight: 700, color: '#0f172a', marginBottom: '24px' },
  filterBar: { display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '20px', padding: '16px', background: '#f8fafc', borderRadius: '12px' },
  searchInput: { flex: 2, minWidth: '200px', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '14px' },
  select: { flex: 1, minWidth: '140px', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '14px', background: '#fff' },
  cityInput: { flex: 1, minWidth: '120px', padding: '10px 14px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '14px' },
  checkboxLabel: { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', color: '#475569' },
  resultCount: { fontSize: '14px', color: '#64748b', marginBottom: '16px' },
  loading: { textAlign: 'center', padding: '40px', color: '#64748b' },
  empty: { textAlign: 'center', padding: '40px', color: '#94a3b8' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' },
  cardLink: { textDecoration: 'none', color: 'inherit' },
  card: { background: '#fff', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', transition: 'box-shadow 0.2s' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' },
  typeBadge: { background: '#e0f2fe', color: '#0369a1', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 },
  verifiedBadge: { background: '#dcfce7', color: '#166534', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 },
  cardTitle: { fontSize: '18px', fontWeight: 600, color: '#0f172a', margin: '0 0 6px' },
  cardCategory: { fontSize: '14px', color: '#0ea5e9', margin: '0 0 8px', fontWeight: 500 },
  cardLocation: { fontSize: '14px', color: '#64748b', margin: '0 0 12px' },
  cardMeta: { display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' },
  freeTag: { background: '#dcfce7', color: '#166534', padding: '2px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 600 },
  phone: { fontSize: '13px', color: '#64748b' },
  rating: { fontSize: '13px', color: '#f59e0b' },
  pagination: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', marginTop: '32px' },
  pageBtn: { padding: '8px 20px', border: '1px solid #e2e8f0', borderRadius: '8px', background: '#fff', cursor: 'pointer', fontSize: '14px' },
  pageInfo: { fontSize: '14px', color: '#64748b' },
};