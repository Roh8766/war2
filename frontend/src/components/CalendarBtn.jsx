import React from 'react';

const CalendarBtn = ({ event }) => {
  const buildUrl = () => {
    const base    = 'https://calendar.google.com/calendar/render?action=TEMPLATE';
    const text    = encodeURIComponent(event.title);
    const details = encodeURIComponent(event.description);
    const dateStr = new Date(event.date).toISOString().split('T')[0].replace(/-/g, '');
    return `${base}&text=${text}&details=${details}&dates=${dateStr}/${dateStr}`;
  };

  return (
    <a
      href={buildUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Add "${event.title}" to Google Calendar`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.4rem',
        padding: '0.45rem 1rem',
        borderRadius: 8,
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(99,102,241,0.30)',
        color: '#a5b4fc',
        fontSize: '0.8rem',
        fontWeight: 600,
        textDecoration: 'none',
        transition: 'all 0.2s ease',
        letterSpacing: '0.02em',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'rgba(99,102,241,0.20)';
        e.currentTarget.style.borderColor = 'rgba(129,140,248,0.55)';
        e.currentTarget.style.color = '#c7d2fe';
        e.currentTarget.style.boxShadow = '0 0 12px rgba(99,102,241,0.25)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
        e.currentTarget.style.borderColor = 'rgba(99,102,241,0.30)';
        e.currentTarget.style.color = '#a5b4fc';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Google Calendar icon (SVG) */}
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8"  y1="2" x2="8"  y2="6" />
        <line x1="3"  y1="10" x2="21" y2="10" />
      </svg>
      Add to Calendar
    </a>
  );
};

export default CalendarBtn;
