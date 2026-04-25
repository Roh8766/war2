import React, { useState, useEffect } from 'react';
import Wizard from './components/Wizard';
import EducationalGuides from './components/EducationalGuides';
import ChatBot from './components/ChatBot';
import ConstituencyMap from './components/ConstituencyMap';
import CandidateCards from './components/CandidateCards';

/* ── Tiny icon helpers ─────────────────────────────────────── */
const Icon = ({ d, size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className={className}>
    <path d={d} />
  </svg>
);

const NAV_LINKS = [
  { href: '#wizard',        label: 'My Ballot'     },
  { href: '#map',           label: 'Map'           },
  { href: '#candidates',    label: 'Candidates'    },
  { href: '#guides',        label: 'Guides'        },
];

function App() {
  const [dark, setDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  /* Persist dark-mode choice */
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved) setDark(saved === 'dark');
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  /* Shrink nav on scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div style={{ minHeight: '100vh' }}>

      {/* ── NAVBAR ─────────────────────────────────────────── */}
      <header
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
          transition: 'all 0.3s ease',
          background: scrolled
            ? 'rgba(10,8,24,0.92)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(99,102,241,0.15)'
            : '1px solid transparent',
          padding: scrolled ? '0.75rem 2rem' : '1.25rem 2rem',
        }}
      >
        <div style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          {/* Logo */}
          <a href="#" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{
              width: 36, height: 36, borderRadius: '10px',
              background: 'linear-gradient(135deg,#4f46e5,#7c3aed)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 16px rgba(99,102,241,0.4)',
            }}>
              <span style={{ fontSize: '1.1rem' }}>🗳️</span>
            </div>
            <span style={{
              fontFamily: 'Outfit, sans-serif', fontWeight: 800,
              fontSize: '1.1rem', letterSpacing: '-0.02em',
              background: 'linear-gradient(135deg,#818cf8,#c084fc)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>
              ElectSmart
            </span>
          </a>

          {/* Nav links */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {NAV_LINKS.map(link => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          {/* Theme toggle */}
          <button
            onClick={() => setDark(d => !d)}
            aria-label="Toggle dark mode"
            style={{
              width: 40, height: 40, borderRadius: '10px',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.10)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: '#94a3b8',
              transition: 'all 0.2s',
              fontSize: '1.1rem',
            }}
          >
            {dark ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      {/* ── HERO ───────────────────────────────────────────── */}
      <section style={{ paddingTop: '7rem', paddingBottom: '4rem', textAlign: 'center', padding: '8rem 1.5rem 4rem' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }} className="animate-fade-up">
          {/* Eyebrow */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.4rem 1rem', borderRadius: '999px',
            background: 'rgba(99,102,241,0.12)',
            border: '1px solid rgba(99,102,241,0.30)',
            marginBottom: '1.5rem',
            fontSize: '0.8rem', fontWeight: 600,
            color: '#a5b4fc', letterSpacing: '0.05em', textTransform: 'uppercase',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#818cf8', display: 'inline-block', animation: 'pulse-ring 2s infinite' }} />
            Your Smart Voting Companion
          </div>

          {/* Headline */}
          <h1 style={{ fontSize: 'clamp(2.5rem,6vw,4.5rem)', fontFamily: 'Outfit,sans-serif', fontWeight: 900, marginBottom: '1.25rem', lineHeight: 1.1 }}>
            <span className="gradient-text">Vote Smarter.</span>
            <br />
            <span style={{ color: '#e2e8f0' }}>Know Your Rights.</span>
          </h1>

          {/* Sub */}
          <p style={{ fontSize: '1.175rem', color: '#94a3b8', maxWidth: 580, margin: '0 auto 2rem', lineHeight: 1.7 }}>
            Your all-in-one election guide — find deadlines, research candidates,
            locate your polling place, and get instant answers from our vote guide chatbot.
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#wizard" className="btn-primary btn-glow" style={{ textDecoration: 'none' }}>
              🧙 Start My Voting Guide
            </a>
            <a href="#map" className="btn-ghost" style={{ textDecoration: 'none' }}>
              🗺️ View Constituency Map
            </a>
          </div>
        </div>

        {/* Stats row */}
        <div style={{
          maxWidth: 700, margin: '4rem auto 0',
          display: 'grid', gridTemplateColumns: 'repeat(3,1fr)',
          gap: '1rem',
        }}>
          {[
            { n: '50', label: 'States Covered',   icon: '🌎' },
            { n: '100%', label: 'Free to Use',     icon: '✅' },
            { n: '24/7', label: 'Chatbot Support', icon: '🤖' },
          ].map((s, i) => (
            <div key={i} className="glass" style={{ padding: '1.25rem', textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{s.icon}</div>
              <div style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 800, fontSize: '1.75rem', background: 'linear-gradient(135deg,#818cf8,#c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{s.n}</div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" style={{ margin: '0 2rem' }} />

      {/* ── WIZARD ─────────────────────────────────────────── */}
      <section id="wizard" style={{ padding: '5rem 1.5rem' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 800, fontSize: 'clamp(1.75rem,4vw,2.5rem)', color: '#e2e8f0', marginBottom: '0.75rem' }}>
              🧙 Your <span className="gradient-text">Personalized</span> Voting Wizard
            </h2>
            <p style={{ color: '#64748b', fontSize: '1rem' }}>
              Answer 3 quick questions — get your personalized election timeline and polling location.
            </p>
          </div>
          <Wizard />
        </div>
      </section>

      <div className="section-divider" style={{ margin: '0 2rem' }} />

      {/* ── CONSTITUENCY MAP ───────────────────────────────── */}
      <section id="map" style={{ padding: '5rem 1.5rem' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 800, fontSize: 'clamp(1.75rem,4vw,2.5rem)', color: '#e2e8f0', marginBottom: '0.75rem' }}>
              🗺️ <span className="gradient-text">Constituency</span> Map
            </h2>
            <p style={{ color: '#64748b', fontSize: '1rem' }}>
              Explore electoral districts, representatives, and upcoming elections by state.
            </p>
          </div>
          <ConstituencyMap />
        </div>
      </section>

      <div className="section-divider" style={{ margin: '0 2rem' }} />

      {/* ── CANDIDATE CARDS ────────────────────────────────── */}
      <section id="candidates" style={{ padding: '5rem 1.5rem' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 800, fontSize: 'clamp(1.75rem,4vw,2.5rem)', color: '#e2e8f0', marginBottom: '0.75rem' }}>
              🧑‍💼 Meet the <span className="gradient-text">Candidates</span>
            </h2>
            <p style={{ color: '#64748b', fontSize: '1rem' }}>
              Hover over a card to see their key policy positions. Filter by party.
            </p>
          </div>
          <CandidateCards />
        </div>
      </section>

      <div className="section-divider" style={{ margin: '0 2rem' }} />

      {/* ── EDUCATIONAL GUIDES ─────────────────────────────── */}
      <section id="guides" style={{ padding: '5rem 1.5rem' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <EducationalGuides />
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────── */}
      <footer style={{
        borderTop: '1px solid rgba(99,102,241,0.15)',
        padding: '3rem 2rem',
        textAlign: 'center',
        background: 'rgba(0,0,0,0.3)',
      }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <div style={{ fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.5rem' }}>
            <span className="gradient-text">ElectSmart</span>
          </div>
          <p style={{ color: '#475569', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
            Built with ❤️ for informed voters. Powered by Google Cloud.
          </p>
          <p style={{ color: '#334155', fontSize: '0.8rem' }}>
            ⚠️ This is an educational tool. Always verify information with your local election office or{' '}
            <a href="https://vote.gov" target="_blank" rel="noopener noreferrer" style={{ color: '#818cf8' }}>vote.gov</a>.
          </p>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
            {['Privacy Policy', 'Terms of Use', 'Accessibility'].map(l => (
              <a key={l} href="#" style={{ color: '#475569', fontSize: '0.8rem', textDecoration: 'none' }}
                onMouseEnter={e => e.target.style.color = '#818cf8'}
                onMouseLeave={e => e.target.style.color = '#475569'}>
                {l}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* ── CHATBOT ────────────────────────────────────────── */}
      <ChatBot />
    </div>
  );
}

export default App;
