import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Link } from 'react-router-dom';
import { resourceAPI } from '../services/api';
import L from 'leaflet';

// Fix default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({ iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png', iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png', shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png' });

function LocationControl() {
  const map = useMap();
  const [locating, setLocating] = useState(false);

  const locate = () => {
    setLocating(true);
    map.locate({ setView: true, maxZoom: 13, timeout: 10000 });
    map.once('locationfound', () => setLocating(false));
    map.once('locationerror', () => setLocating(false));
  };

  return (
    <button onClick={locate} style={{ position: 'absolute', top: '10px', right: '10px', zIndex: 1000, padding: '8px 14px', background: '#fff', border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}>
      {locating ? 'Locating...' : '📍 My Location'}
    </button>
  );
}

export default function MapView() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const defaultCenter = [-26.2041, 28.0473]; // Johannesburg

  useEffect(() => {
    resourceAPI.getAll({ limit: 200 })
      .then(res => setResources(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ padding: '24px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '20px' }}>Resource Map</h1>
      <div style={{ height: '70vh', borderRadius: '12px', overflow: 'hidden', border: '2px solid #e2e8f0' }}>
        <MapContainer center={defaultCenter} zoom={6} style={{ height: '100%', width: '100%' }}>
          <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <LocationControl />
          {resources.filter(r => r.location?.coordinates?.[0] !== 0).map(r => (
            <Marker key={r._id} position={[r.location.coordinates[1], r.location.coordinates[0]]}>
              <Popup>
                <Link to={`/resources/${r._id}`} style={{ textDecoration: 'none', color: '#0369a1', fontWeight: 600 }}>{r.name}</Link>
                <p style={{ margin: '4px 0 0', fontSize: '13px' }}>{r.type} • {r.address?.city}</p>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}