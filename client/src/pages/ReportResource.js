import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { reportAPI } from '../services/api';

export default function ReportResource() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [type, setType] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await reportAPI.create({ resource: id, type, description });
      setSuccess(true);
    } catch (err) {
      alert('Failed to submit report');
    } finally {
      setLoading(false);
    }
  };

  if (success) return (
    <div style={{ textAlign: 'center', padding: '80px 24px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 600 }}>✅ Report Submitted</h2>
      <p style={{ color: '#64748b', marginTop: '12px' }}>Thank you for helping keep our data accurate.</p>
      <button onClick={() => navigate('/resources')} style={{ marginTop: '20px', padding: '10px 24px', background: '#0ea5e9', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>Back to Resources</button>
    </div>
  );

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '24px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px' }}>Report an Issue</h1>
      <p style={{ color: '#64748b', marginBottom: '24px' }}>Help us keep resource information accurate and up-to-date.</p>
      <form onSubmit={handleSubmit} style={{ background: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
        <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, marginBottom: '6px' }}>Issue Type</label>
        <select value={type} onChange={e => setType(e.target.value)} required style={{ width: '100%', padding: '10px', border: '1px solid #e2e8f0', borderRadius: '8px', marginBottom: '16px', fontSize: '14px' }}>
          <option value="">Select type...</option>
          <option value="outdated_info">Outdated Information</option>
          <option value="closed_permanently">Permanently Closed</option>
          <option value="incorrect_location">Incorrect Location</option>
          <option value="service_unavailable">Service Unavailable</option>
          <option value="accessibility_issue">Accessibility Issue</option>
          <option value="other">Other</option>
        </select>
        <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, marginBottom: '6px' }}>Description</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} required rows={4} style={{ width: '100%', padding: '10px', border: '1px solid #e2e8f0', borderRadius: '8px', marginBottom: '16px', fontSize: '14px', resize: 'vertical' }} placeholder="Describe the issue..." />
        <button type="submit" disabled={loading} style={{ width: '100%', padding: '14px', background: '#f59e0b', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 600, cursor: 'pointer' }}>{loading ? 'Submitting...' : 'Submit Report'}</button>
      </form>
    </div>
  );
}