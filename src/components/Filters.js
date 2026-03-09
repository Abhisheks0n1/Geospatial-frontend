import React from 'react';

function Filters({ states, cities, selectedState, selectedCity, onStateChange, onCityChange }) {

  return (
    <div
      style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        zIndex: 9999,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        color: 'white',
        padding: '20px',
        borderRadius: '12px',
        border: '2px solid #00d4ff',
        minWidth: '300px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
        fontSize: '16px',
      }}
    >
      <h3 style={{ marginBottom: '12px', color: '#00d4ff' }}>Filters</h3>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '6px' }}>State:</label>
        <select
          value={selectedState}
          onChange={(e) => {
            onStateChange(e.target.value);
            onCityChange('');
          }}
          style={{
            width: '100%',
            padding: '10px',
            fontSize: '16px',
            backgroundColor: '#1a1a1a',
            color: 'white',
            border: '1px solid #444',
            borderRadius: '6px',
          }}
        >
          <option value="">-- Select State --</option>
          {states.map((state) => (
            <option key={state.id} value={state.id}>
              {state.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '6px' }}>City:</label>
        <select
          value={selectedCity}
          onChange={(e) => onCityChange(e.target.value)}
          disabled={!selectedState}
          style={{
            width: '100%',
            padding: '10px',
            fontSize: '16px',
            backgroundColor: '#1a1a1a',
            color: selectedState ? 'white' : '#888',
            border: '1px solid #444',
            borderRadius: '6px',
          }}
        >
          <option value="">-- Select City --</option>
          {cities.map((city) => (
            <option key={city.id} value={city.id}>
              {city.name}
            </option>
          ))}
        </select>
      </div>

      <div style={{ marginTop: '16px', fontSize: '13px', color: '#aaa' }}>
        States loaded: {states.length} | Cities loaded: {cities.length}
      </div>
    </div>
  );
}

export default Filters;