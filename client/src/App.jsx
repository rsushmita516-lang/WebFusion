import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import './App.css';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const WASTE_TYPES = [
  { value: '', label: 'All Waste Types' },
  { value: 'battery', label: 'Battery' },
  { value: 'phone', label: 'Phone' },
  { value: 'laptop', label: 'Laptop' },
  { value: 'charger', label: 'Charger' },
  { value: 'cables', label: 'Cables' },
  { value: 'small_appliance', label: 'Small Appliance' },
];

const MAP_BOUNDS = {
  minLat: 8,
  maxLat: 37,
  minLng: 68,
  maxLng: 97,
};

function normalizeCoordinate(value, min, max) {
  if (max === min) return 0;
  return ((value - min) / (max - min)) * 100;
}

function App() {
  const [wasteType, setWasteType] = useState('');
  const [searchText, setSearchText] = useState('');
  const [dropoffPoints, setDropoffPoints] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const fetchDropoffPoints = async () => {
      setIsLoading(true);
      setErrorMessage('');

      try {
        const response = await axios.get(`${API_BASE_URL}/dropoff-points`, {
          params: {
            wasteType: wasteType || undefined,
            search: searchText || undefined,
          },
        });

        setDropoffPoints(response.data.data || []);
      } catch (error) {
        setErrorMessage('Unable to load drop-off points. Please check backend and MongoDB connection.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchDropoffPoints();
  }, [searchText, wasteType]);

  const summaryText = useMemo(() => {
    if (isLoading) return 'Loading locations...';
    if (errorMessage) return errorMessage;
    if (!dropoffPoints.length) return 'No centers found for this filter.';
    return `${dropoffPoints.length} center(s) found`;
  }, [dropoffPoints.length, errorMessage, isLoading]);

  const handleGetDirections = (location) => {
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${location.latitude},${location.longitude}`;
    window.open(mapsUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <main className="app-shell">
      <header className="hero">
        <p className="eyebrow">Web Fusion Project</p>
        <h1>E-Waste Drop-off Locator</h1>
        <p className="hero-copy">
          Find verified disposal centers for batteries, phones, laptops, chargers, and more.
        </p>
      </header>

      <section className="controls">
        <label className="input-group" htmlFor="wasteType">
          Waste Type
          <select
            id="wasteType"
            value={wasteType}
            onChange={(event) => setWasteType(event.target.value)}
          >
            {WASTE_TYPES.map((type) => (
              <option key={type.value || 'all'} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </label>

        <label className="input-group" htmlFor="searchText">
          Search by city or address
          <input
            id="searchText"
            type="text"
            placeholder="Example: Bengaluru"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
        </label>
      </section>

      <p className="status-message">{summaryText}</p>

      <section className="content-grid">
        <article className="panel list-panel">
          <h2>Drop-off Points</h2>
          <div className="location-list">
            {!isLoading && !errorMessage && !dropoffPoints.length && (
              <p className="empty-state">Try changing the waste type or search text.</p>
            )}

            {dropoffPoints.map((location) => (
              <div key={location._id} className="location-card">
                <div className="location-header">
                  <h3>{location.name}</h3>
                  <span>{location.city}</span>
                </div>
                <p>{location.address}</p>
                <p className="meta">Hours: {location.hours}</p>
                <p className="meta">Phone: {location.phone || 'Not available'}</p>
                <div className="chip-row">
                  {location.acceptedWasteTypes.map((type) => (
                    <span key={`${location._id}-${type}`} className="chip">
                      {type.replace('_', ' ')}
                    </span>
                  ))}
                </div>
                <button type="button" onClick={() => handleGetDirections(location)}>
                  Get Directions
                </button>
              </div>
            ))}
          </div>
        </article>

        <article className="panel map-panel">
          <h2>Mock Map View</h2>
          <div className="mock-map" role="img" aria-label="Mock map plotting drop-off points">
            <div className="map-grid" />
            {dropoffPoints.map((location) => {
              const left = normalizeCoordinate(location.longitude, MAP_BOUNDS.minLng, MAP_BOUNDS.maxLng);
              const top = 100 - normalizeCoordinate(location.latitude, MAP_BOUNDS.minLat, MAP_BOUNDS.maxLat);

              return (
                <button
                  key={`marker-${location._id}`}
                  type="button"
                  className="marker"
                  style={{ left: `${left}%`, top: `${top}%` }}
                  title={`${location.name} - ${location.city}`}
                  onClick={() => handleGetDirections(location)}
                >
                  <span />
                </button>
              );
            })}
          </div>
          <p className="map-note">
            This is a mock map. Marker placement is approximate and intended for MVP demonstration.
          </p>
        </article>
      </section>
    </main>
  );
}

export default App;
