import React, { useState } from 'react';

const GUIDES = {
  voter: {
    title: 'How to Register as a Voter',
    icon: '📋',
    gradient: 'linear-gradient(135deg,#3b82f6,#6366f1)',
    glow: 'rgba(99,102,241,0.30)',
    steps: [
      { icon: '🪪', title: 'Check Eligibility', desc: 'U.S. citizen, 18+ on Election Day, meet your state\'s residency requirements.' },
      { icon: '💻', title: 'Choose Your Method', desc: 'Online (42 states + DC), by mail using the National Mail Voter Registration Form, or in person at your local election office.' },
      { icon: '📬', title: 'Submit Application', desc: 'Submit before your state\'s deadline — typically 15–30 days before the election.' },
      { icon: '✅', title: 'Verify Registration', desc: 'Check your voter registration status a few weeks after submitting at vote.gov.' },
    ],
  },
  candidate: {
    title: 'How to Run as a Candidate',
    icon: '🏛️',
    gradient: 'linear-gradient(135deg,#f59e0b,#ef4444)',
    glow: 'rgba(245,158,11,0.28)',
    steps: [
      { icon: '📏', title: 'Determine Eligibility', desc: 'Check age, citizenship, and residency requirements for the specific office — Local, State, or Federal.' },
      { icon: '📄', title: 'File Paperwork', desc: 'Submit a Declaration of Candidacy or Statement of Organization with your local board of elections.' },
      { icon: '💰', title: 'Campaign Finance', desc: 'Register a candidate committee and understand reporting requirements for donations and expenditures.' },
      { icon: '✍️', title: 'Ballot Access', desc: 'Many offices require collecting a minimum number of signatures from registered voters in your district.' },
    ],
  },
  process: {
    title: 'The Voting Process Step-by-Step',
    icon: '🗳️',
    gradient: 'linear-gradient(135deg,#06b6d4,#3b82f6)',
    glow: 'rgba(6,182,212,0.28)',
    steps: [
      { icon: '🔍', title: 'Research Your Ballot', desc: 'Look up your sample ballot ahead of time to research candidates and ballot measures at ballotpedia.org.' },
      { icon: '📬', title: 'Choose How to Vote', desc: 'Decide between early voting, mail-in/absentee ballot, or voting in person on Election Day.' },
      { icon: '🗳️', title: 'Cast Your Vote', desc: 'Follow ballot instructions carefully. If voting in person, ensure you have any required identification.' },
      { icon: '📡', title: 'Track Your Ballot', desc: 'If voting by mail, many states allow you to track your ballot online to ensure it was received and counted.' },
    ],
  },
};

const TAB_KEYS = Object.keys(GUIDES);

const EducationalGuides = () => {
  const [active, setActive] = useState('voter');
  const guide = GUIDES[active];

  return (
    <div>
      {/* Section header */}
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <h2 style={{
          fontFamily: 'Outfit,sans-serif', fontWeight: 800,
          fontSize: 'clamp(1.75rem,4vw,2.5rem)',
          color: '#e2e8f0', marginBottom: '0.75rem',
        }}>
          📚 Election <span className="gradient-text">Information Hub</span>
        </h2>
        <p style={{ color: '#64748b', fontSize: '1rem' }}>
          Everything you need to participate in the democratic process.
        </p>
      </div>

      {/* Tab buttons */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
        {TAB_KEYS.map(key => {
          const g = GUIDES[key];
          const isActive = active === key;
          return (
            <button
              key={key}
              onClick={() => setActive(key)}
              aria-pressed={isActive}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.625rem 1.375rem',
                borderRadius: 999,
                fontFamily: 'Outfit,sans-serif', fontWeight: 600, fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                background: isActive ? g.gradient : 'rgba(255,255,255,0.04)',
                color: isActive ? '#fff' : '#64748b',
                border: isActive ? '1px solid rgba(255,255,255,0.15)' : '1px solid rgba(255,255,255,0.08)',
                boxShadow: isActive ? `0 0 20px ${g.glow}` : 'none',
                transform: isActive ? 'scale(1.04)' : 'scale(1)',
              }}
            >
              <span>{g.icon}</span>
              <span>{g.title.split(' ').slice(0, 3).join(' ')}</span>
            </button>
          );
        })}
      </div>

      {/* Content card */}
      <div
        key={active}
        className="glass-card animate-fade-up"
        style={{ overflow: 'hidden' }}
      >
        {/* Header band */}
        <div style={{
          padding: '1.75rem 2rem',
          background: guide.gradient.replace('linear-gradient', 'linear-gradient').replace(')', ',0.18)').replace('135deg,', '135deg,'),
          backgroundImage: guide.gradient,
          opacity: 1,
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Decorative circle */}
          <div style={{
            position: 'absolute', right: -30, top: -30,
            width: 140, height: 140, borderRadius: '50%',
            background: 'rgba(255,255,255,0.06)',
          }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', position: 'relative' }}>
            <span style={{ fontSize: '2.5rem', filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.4))' }}>{guide.icon}</span>
            <div>
              <h3 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 800, fontSize: '1.3rem', color: '#fff', margin: 0 }}>
                {guide.title}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.70)', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>
                Step-by-step guide to help you navigate the process
              </p>
            </div>
          </div>
        </div>

        {/* Steps grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.25rem',
          padding: '1.75rem 2rem',
        }}>
          {guide.steps.map((step, i) => (
            <div
              key={i}
              className="animate-fade-up"
              style={{
                display: 'flex', gap: '1rem', alignItems: 'flex-start',
                padding: '1.125rem',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 14,
                animationDelay: `${i * 80}ms`,
                opacity: 0, animationFillMode: 'forwards',
                transition: 'border-color 0.3s, box-shadow 0.3s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(99,102,241,0.30)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(99,102,241,0.12)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Number badge */}
              <div style={{
                width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                background: 'rgba(99,102,241,0.15)',
                border: '1px solid rgba(99,102,241,0.30)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Outfit,sans-serif', fontWeight: 800,
                fontSize: '0.9rem', color: '#818cf8',
              }}>
                {i + 1}
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.375rem' }}>
                  <span style={{ fontSize: '1rem' }}>{step.icon}</span>
                  <h4 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '0.9rem', color: '#e2e8f0', margin: 0 }}>
                    {step.title}
                  </h4>
                </div>
                <p style={{ fontSize: '0.825rem', color: '#64748b', lineHeight: 1.65, margin: 0 }}>
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer tip */}
        <div style={{
          padding: '1rem 2rem',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          background: 'rgba(0,0,0,0.15)',
          textAlign: 'center',
          fontSize: '0.8rem', color: '#475569',
        }}>
          For official details, visit your{' '}
          <a href="https://www.usa.gov/election-office" target="_blank" rel="noopener noreferrer" style={{ color: '#818cf8', textDecoration: 'underline' }}>
            local Secretary of State
          </a>{' '}
          website or{' '}
          <a href="https://vote.gov" target="_blank" rel="noopener noreferrer" style={{ color: '#818cf8', textDecoration: 'underline' }}>
            Vote.gov
          </a>.
        </div>
      </div>
    </div>
  );
};

export default EducationalGuides;
