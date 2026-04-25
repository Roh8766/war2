import React from 'react';

const MapLocator = ({ pollingPlace }) => {
  if (!pollingPlace) return null;

  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(pollingPlace.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(pollingPlace.address)}`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

      {/* Info card */}
      <div style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(99,102,241,0.20)',
        borderRadius: 16,
        padding: '1.25rem 1.5rem',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '1rem',
        flexWrap: 'wrap',
      }}>
        {/* Pin icon */}
        <div style={{
          width: 44, height: 44, borderRadius: 12, flexShrink: 0,
          background: 'rgba(99,102,241,0.15)',
          border: '1px solid rgba(99,102,241,0.30)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.25rem',
        }}>
          📍
        </div>

        <div style={{ flex: 1 }}>
          <h4 style={{
            fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1.05rem',
            color: '#e2e8f0', margin: '0 0 0.25rem',
          }}>
            {pollingPlace.locationName}
          </h4>
          <p style={{ color: '#64748b', fontSize: '0.875rem', margin: '0 0 0.75rem' }}>
            {pollingPlace.address}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.625rem' }}>
            {/* Hours */}
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.375rem',
              padding: '0.35rem 0.875rem', borderRadius: 999,
              background: 'rgba(6,182,212,0.12)',
              border: '1px solid rgba(6,182,212,0.25)',
              color: '#22d3ee', fontSize: '0.78rem', fontWeight: 600,
            }}>
              🕐 {pollingPlace.pollingHours}
            </span>

            {/* Directions button */}
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get directions to polling place"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.375rem',
                padding: '0.35rem 0.875rem', borderRadius: 999,
                background: 'rgba(99,102,241,0.15)',
                border: '1px solid rgba(99,102,241,0.30)',
                color: '#a5b4fc', fontSize: '0.78rem', fontWeight: 600,
                textDecoration: 'none', transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.28)'; e.currentTarget.style.boxShadow = '0 0 12px rgba(99,102,241,0.25)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.15)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              🗺️ Get Directions
            </a>
          </div>
        </div>
      </div>

      {/* Map embed */}
      <div style={{
        borderRadius: 16, overflow: 'hidden',
        border: '1px solid rgba(99,102,241,0.20)',
        height: 320, position: 'relative',
        background: 'rgba(0,0,0,0.3)',
      }}>
        <iframe
          title={`Map showing ${pollingPlace.locationName}`}
          width="100%"
          height="100%"
          frameBorder="0"
          scrolling="no"
          marginHeight="0"
          marginWidth="0"
          src={mapUrl}
          style={{ position: 'absolute', inset: 0, filter: 'hue-rotate(200deg) saturate(0.6) brightness(0.85)' }}
          aria-label={`Map showing location of ${pollingPlace.locationName} at ${pollingPlace.address}`}
          loading="lazy"
        />
      </div>

      {/* Tip */}
      <div style={{
        background: 'rgba(245,158,11,0.08)',
        border: '1px solid rgba(245,158,11,0.20)',
        borderRadius: 12, padding: '0.875rem 1rem',
        fontSize: '0.8rem', color: '#fbbf24',
        display: 'flex', gap: '0.5rem', alignItems: 'flex-start',
      }}>
        <span>💡</span>
        <span>
          <strong>Tip:</strong> Bring a valid photo ID and arrive 15 minutes early to avoid queues.
          Check <a href="https://vote.gov" target="_blank" rel="noopener noreferrer" style={{ color: '#f59e0b', textDecoration: 'underline' }}>vote.gov</a> for the latest hours.
        </span>
      </div>
    </div>
  );
};

export default MapLocator;
