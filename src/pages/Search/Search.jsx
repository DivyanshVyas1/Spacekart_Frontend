import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSpace } from '../../context/SpaceContext';
import SpaceCard from '../../components/SpaceCard';
import Button from '../../components/Button';
import './Search.css';

const Search = () => {
  const [searchParams] = useSearchParams();
  const { spaces, filters, updateFilters, loading } = useSpace();
  const [localFilters, setLocalFilters] = useState({
    type: searchParams.get('type') || filters.type || 'parking',
    interval: filters.interval || 'monthly',
    location: searchParams.get('location') || filters.location || '',
    date: filters.date || '',
    instantBook: filters.instantBook || false,
    deposit: filters.deposit || false,
  });

  // Sync with URL params when they change
  useEffect(() => {
    const typeFromUrl = searchParams.get('type');
    if (typeFromUrl && typeFromUrl !== localFilters.type) {
      setLocalFilters(prev => ({ ...prev, type: typeFromUrl }));
    }
  }, [searchParams]);

  useEffect(() => {
    updateFilters(localFilters);
  }, [localFilters, updateFilters]);

  const handleFilterChange = (key, value) => {
    setLocalFilters({
      ...localFilters,
      [key]: value,
    });
  };

  const filteredSpaces = spaces.filter((space) => {
    if (localFilters.type && space.type !== localFilters.type) return false;
    if (localFilters.location && !space.location?.toLowerCase().includes(localFilters.location.toLowerCase())) return false;
    if (localFilters.instantBook && !space.instantBook) return false;
    return true;
  });

  if (loading) return <p style={{ textAlign: 'center', padding: '2rem' }}>Searching spaces...</p>;

  return (
    <div className="search-page">
      {/* Primary Filter Bar */}
      <div className="search-primary-filters">
        <div className="filter-group">
          <input
            type="date"
            value={localFilters.date}
            onChange={(e) => handleFilterChange('date', e.target.value)}
            className="filter-input"
          />
        </div>

        <div className="filter-segmented">
          <button
            className={`segmented-button ${localFilters.type === 'storage' ? 'active' : ''}`}
            onClick={() => handleFilterChange('type', 'storage')}
          >
            Storage
          </button>
          <button
            className={`segmented-button ${localFilters.type === 'parking' ? 'active' : ''}`}
            onClick={() => handleFilterChange('type', 'parking')}
          >
            Parking
          </button>
        </div>

        <div className="filter-segmented">
          <button
            className={`segmented-button ${localFilters.interval === 'monthly' ? 'active' : ''}`}
            onClick={() => handleFilterChange('interval', 'monthly')}
          >
            Monthly
          </button>
          <button
            className={`segmented-button ${localFilters.interval === 'hourly' ? 'active' : ''}`}
            onClick={() => handleFilterChange('interval', 'hourly')}
          >
            Hourly/Daywise
          </button>
        </div>

        <div className="filter-group">
          <input
            type="text"
            placeholder="Jodhpur, Rajasthan 461331"
            value={localFilters.location}
            onChange={(e) => handleFilterChange('location', e.target.value)}
            className="filter-input"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="search-content">
        <div className="search-map">
          <div className="map-placeholder">
            <p>Map View</p>
            <p>Map integration will be displayed here</p>
          </div>
        </div>

        <div className="search-results">
          <h2 className="search-results-title">
            {filteredSpaces.length} spaces found
          </h2>
          <div className="search-results-grid">
            {filteredSpaces.length === 0 ? (
              <p className="no-results">No spaces found matching your criteria</p>
            ) : (
              filteredSpaces.map((space) => (
                <SpaceCard
                  key={space._id || space.id}
                  space={space}
                  onBookClick={(id) => window.location.href = `/spaces/${id}`}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;
