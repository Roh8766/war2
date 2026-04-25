import React from 'react';
import CalendarBtn from './CalendarBtn';

const TYPE_CONFIG = {
  registration: { icon: '📋', color: '#f59e0b', glow: 'rgba(245,158,11,0.25)', label: 'Registration' },
  research:     { icon: '🔍', color: '#06b6d4', glow: 'rgba(6,182,212,0.25)',  label: 'Research'     },
  polling:      { icon: '🗳️', color: '#818cf8', glow: 'rgba(129,140,248,0.30)', label: 'Election Day' },
};

const Timeline = ({ events }) => {
  if (!events || events.length === 0) {
    return (
      <p style={{ color: '#475569', textAlign: 'center', padding: '2rem' }}>
        No events found.
      </p>
    );
  }

  return (
    <div style={{ position: 'relative', paddingLeft: '1.5rem' }}>
      {/* Vertical track */}
      <div style={{
        position: 'absolute', left: 0, top: 8, bottom: 8,
        width: 2,
        background: 'linear-gradient(180deg, rgba(99,102,241,0.6), rgba(168,85,247,0.4), rgba(6,182,212,0.3))',
        borderRadius: 2,
      }} />

      {events.map((event, index) => {
        const isPast = new Date(event.date) < new Date();
        const cfg    = TYPE_CONFIG[event.type] || TYPE_CONFIG.polling;
        const dateObj = new Date(event.date);
        const formatted = dateObj.toLocaleDateString('en-US', {
          weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
        });

        return (
          <div
            key={event.id}
            className="animate-fade-up"
            style={{
              position: 'relative',
              marginBottom: index < events.length - 1 ? '1.75rem' : 0,
              paddingLeft: '1.75rem',
              animationDelay: `${index * 120}ms`,
              opacity: 0,
              animationFillMode: 'forwards',
            }}
          >
            {/* Dot */}
            <div style={{
              position: 'absolute',
              left: -6,
              top: 14,
              width: 14,
              height: 14,
              borderRadius: '50%',
              background: isPast ? 'rgba(71,85,105,0.8)' : cfg.color,
              boxShadow: isPast ? 'none' : `0 0 12px ${cfg.glow}`,
              border: `2px solid ${isPast ? 'rgba(71,85,105,0.4)' : cfg.color}`,
              transition: 'all 0.3s ease',
            }} />

            {/* Card */}
            <div style={{
              background: isPast
                ? 'rgba(255,255,255,0.02)'
                : 'rgba(255,255,255,0.05)',
              border: `1px solid ${isPast ? 'rgba(255,255,255,0.06)' : `rgba(${cfg.color === '#818cf8' ? '129,140,248' : cfg.color === '#06b6d4' ? '6,182,212' : '245,158,11'},0.25)`}`,
              borderRadius: 16,
              padding: '1.25rem 1.5rem',
              backdropFilter: 'blur(12px)',
              transition: 'box-shadow 0.3s ease',
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.625rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                  <span style={{ fontSize: '1.1rem' }}>{cfg.icon}</span>
                  <h4 style={{
                    fontFamily: 'Outfit,sans-serif', fontWeight: 700,
                    fontSize: '1rem', margin: 0,
                    color: isPast ? '#475569' : '#e2e8f0',
                  }}>
                    {event.title}
                  </h4>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                  {/* Type badge */}
                  <span className={`badge-tag ${event.type === 'polling' ? 'badge-ind' : event.type === 'registration' ? 'badge-rep' : 'badge-dem'}`}>
                    {cfg.label}
                  </span>
                  {/* Date chip */}
                  <span style={{
                    padding: '0.25rem 0.75rem', borderRadius: 999,
                    fontSize: '0.75rem', fontWeight: 600,
                    background: isPast ? 'rgba(71,85,105,0.3)' : `${cfg.glow}`,
                    color: isPast ? '#475569' : cfg.color,
                    border: `1px solid ${isPast ? 'rgba(71,85,105,0.2)' : cfg.glow}`,
                    whiteSpace: 'nowrap',
                  }}>
                    📅 {formatted}
                  </span>
                </div>
              </div>

              <p style={{ color: isPast ? '#334155' : '#94a3b8', fontSize: '0.875rem', lineHeight: 1.65, margin: 0 }}>
                {event.description}
              </p>

              {!isPast && (
                <div style={{ marginTop: '0.875rem', display: 'flex', justifyContent: 'flex-end' }}>
                  <CalendarBtn event={event} />
                </div>
              )}

              {isPast && (
                <div style={{
                  marginTop: '0.625rem',
                  fontSize: '0.75rem', fontWeight: 600,
                  color: '#334155', display: 'flex', alignItems: 'center', gap: '0.375rem',
                }}>
                  ⏳ This date has passed
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Timeline;
