import React, { useState, useEffect } from 'react';
import { resourceAPI, reportAPI } from '../services/api';
import { useAuth } from '../hooks/useAuth';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([resourceAPI.getStats(), reportAPI.getAll({ status: 'pending', limit: 10 })])
      .then(([statsRes, reportsRes]) => {
        setStats(statsRes.data.data);
        setReports(reportsRes.data.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const resolveReport = async (id) => {
    try {
      await reportAPI.resolve(id);
      setReports(prev => prev.filter(r => r._id !== id));
    } catch (err) {
      alert('Failed to resolve report');
    }
  };

  if (loading) return <p style={{ textAlign: 'center', padding: '40px' }}>Loading dashboard...</p>;

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>Admin Dashboard</h1>
      <p style={{ color: '#64748b', marginBottom: '32px' }}>Welcome back, {user?.name}</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        <div style={cardStyle}><h3 style={numStyle}>{stats?.byType?.reduce((s, t) => s + t.count, 0) || 0}</h3><p style={labelStyle}>Total Resources</p></div>
        <div style={cardStyle}><h3 style={numStyle}>{reports.length}</h3><p style={labelStyle}>Pending Reports</p></div>
        <div style={cardStyle}><h3 style={numStyle}>{stats?.byCity?.length || 0}</h3><p style={labelStyle}>Cities</p></div>
        <div style={cardStyle}><h3 style={numStyle}>{stats?.byCategory?.length || 0}</h3><p style={labelStyle}>Categories</p></div>
      </div>

      <h2 style={{ fontSize: '22px', fontWeight: 600, marginBottom: '16px' }}>Resources by Type</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px', marginBottom: '40px' }}>
        {stats?.byType?.map(t => (
          <div key={t._id} style={{ background: '#fff', padding: '16px', borderRadius: '8px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
            <p style={{ fontWeight: 600, color: '#0f172a', margin: '0 0 4px', textTransform: 'capitalize' }}>{t._id}</p>
            <p style={{ fontSize: '20px', fontWeight: 700, color: '#0ea5e9', margin: 0 }}>{t.count}</p>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: '22px', fontWeight: 600, marginBottom: '16px' }}>Pending Reports</h2>
      {reports.length === 0 ? (
        <p style={{ color: '#64748b' }}>No pending reports. All clear! 🎉</p>
      ) : (
        reports.map(r => (
          <div key={r._id} style={{ background: '#fff', padding: '16px', borderRadius: '8px', marginBottom: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
            <p style={{ margin: '0 0 4px', fontWeight: 600 }}>{r.resource?.name || 'Unknown Resource'}</p>
            <p style={{ margin: '0 0 4px', fontSize: '14px', color: '#64748b' }}>{r.type}: {r.description}</p>
            <p style={{ margin: '0 0 8px', fontSize: '13px', color: '#94a3b8' }}>Reported by: {r.reportedBy?.name || 'Unknown'}</p>
            <button onClick={() => resolveReport(r._id)} style={{ padding: '6px 14px', background: '#dcfce7', border: '1px solid #bbf7d0', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', color: '#166534' }}>Resolve</button>
          </div>
        ))
      )}
    </div>
  );
}

const cardStyle = { background: '#fff', padding: '24px', borderRadius: '12px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' };
const numStyle = { fontSize: '32px', fontWeight: 800, color: '#0ea5e9', margin: '0 0 8px' };
const labelStyle = { fontSize: '14px', color: '#64748b', margin: 0 };