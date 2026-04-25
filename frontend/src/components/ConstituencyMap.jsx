import React, { useState } from 'react';

const STATES = ["California","New York","Texas","Florida","Illinois","Pennsylvania","Ohio","Georgia","North Carolina","Michigan"];

const CONSTITUENCIES = {
  California: [
    { id:'ca-d1',  name:'District 1 — Northern CA',   rep:'Rep. Doug LaMalfa',  party:'Republican', next:'Nov 2026' },
    { id:'ca-d12', name:'District 12 — San Francisco', rep:'Rep. Nancy Pelosi',  party:'Democrat',   next:'Nov 2026' },
    { id:'ca-d33', name:'District 33 — Los Angeles',   rep:'Rep. Ted Lieu',      party:'Democrat',   next:'Nov 2026' },
  ],
  'New York': [
    { id:'ny-d1',  name:'District 1 — Eastern Long Island', rep:'Rep. Nick LaLota',  party:'Republican', next:'Nov 2026' },
    { id:'ny-d12', name:'District 12 — Manhattan',          rep:'Rep. Jerry Nadler', party:'Democrat',   next:'Nov 2026' },
  ],
  Texas: [
    { id:'tx-d1',  name:'District 1 — East Texas',  rep:'Rep. Nathaniel Moran',    party:'Republican', next:'Nov 2026' },
    { id:'tx-d7',  name:'District 7 — Houston',     rep:'Rep. Lizzie Fletcher',    party:'Democrat',   next:'Nov 2026' },
    { id:'tx-d30', name:'District 30 — Dallas',     rep:'Rep. Jasmine Crockett',   party:'Democrat',   next:'Nov 2026' },
  ],
  Florida: [
    { id:'fl-d1', name:'District 1 — Pensacola',   rep:'Rep. Matt Gaetz',  party:'Republican', next:'Nov 2026' },
    { id:'fl-d7', name:'District 7 — Central FL',  rep:'Rep. Cory Mills',  party:'Republican', next:'Nov 2026' },
  ],
  Illinois: [
    { id:'il-d5',  name:'District 5 — Chicago North', rep:'Rep. Mike Quigley', party:'Democrat',   next:'Nov 2026' },
    { id:'il-d13', name:'District 13 — Central IL',   rep:'Rep. Nikki Budzinski', party:'Democrat', next:'Nov 2026' },
  ],
  Pennsylvania: [
    { id:'pa-d1', name:'District 1 — Bucks County',    rep:'Rep. Brian Fitzpatrick', party:'Republican', next:'Nov 2026' },
    { id:'pa-d3', name:'District 3 — Western PA',      rep:'Rep. Chris Deluzio',     party:'Democrat',   next:'Nov 2026' },
  ],
  Ohio: [
    { id:'oh-d1',  name:'District 1 — Cincinnati', rep:'Rep. Greg Landsman', party:'Democrat',   next:'Nov 2026' },
    { id:'oh-d15', name:'District 15 — Central OH', rep:'Rep. Mike Carey',   party:'Republican', next:'Nov 2026' },
  ],
  Georgia: [
    { id:'ga-d5',  name:'District 5 — Atlanta',    rep:'Rep. Nikema Williams', party:'Democrat',   next:'Nov 2026' },
    { id:'ga-d12', name:'District 12 — Augusta',   rep:'Rep. Rick Allen',      party:'Republican', next:'Nov 2026' },
  ],
  'North Carolina': [
    { id:'nc-d4',  name:'District 4 — Research Triangle', rep:'Rep. Valerie Foushee', party:'Democrat',   next:'Nov 2026' },
    { id:'nc-d10', name:'District 10 — Western NC',       rep:'Rep. Patrick McHenry', party:'Republican', next:'Nov 2026' },
  ],
  Michigan: [
    { id:'mi-d7',  name:'District 7 — Lansing Area', rep:'Rep. Tom Barrett',   party:'Republican', next:'Nov 2026' },
    { id:'mi-d13', name:'District 13 — Detroit',     rep:'Rep. Shri Thanedar', party:'Democrat',   next:'Nov 2026' },
  ],
};

const PARTY_COLOR = { Democrat:'#3b82f6', Republican:'#ef4444', Independent:'#8b5cf6' };
const PARTY_BG    = { Democrat:'rgba(59,130,246,0.15)', Republican:'rgba(239,68,68,0.15)', Independent:'rgba(139,92,246,0.15)' };

const ConstituencyMap = () => {
  const [state,    setState]    = useState('');
  const [selected, setSelected] = useState(null);

  const districts  = state ? (CONSTITUENCIES[state] || []) : [];
  const mapQuery   = selected
    ? `${selected.name}, ${state}`
    : state
    ? `${state} electoral districts`
    : 'United States Congress districts';

  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=${state ? 9 : 4}&ie=UTF8&iwloc=&output=embed`;

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'1.5rem' }}>

      {/* Controls row */}
      <div style={{ display:'flex', flexWrap:'wrap', gap:'1rem', alignItems:'flex-end' }}>
        <div style={{ flex:'1 1 200px' }}>
          <label htmlFor="map-state" style={{ display:'block', fontSize:'0.75rem', fontWeight:600, color:'#94a3b8', marginBottom:'0.5rem', letterSpacing:'0.04em', textTransform:'uppercase' }}>
            Select State
          </label>
          <select
            id="map-state"
            className="input-dark"
            value={state}
            onChange={e => { setState(e.target.value); setSelected(null); }}
            style={{ backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat:'no-repeat', backgroundPosition:'right 1rem center' }}
          >
            <option value="">— Choose a state —</option>
            {STATES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {state && (
          <div style={{ fontSize:'0.8rem', color:'#64748b', paddingBottom:'0.875rem' }}>
            {districts.length} district{districts.length !== 1 ? 's' : ''} found
          </div>
        )}
      </div>

      {/* Main content: districts + map */}
      <div style={{ display:'grid', gridTemplateColumns:'minmax(0,1fr) minmax(0,2fr)', gap:'1.25rem' }}>

        {/* District list */}
        <div style={{ display:'flex', flexDirection:'column', gap:'0.625rem' }}>
          {!state && (
            <div className="glass" style={{ padding:'2rem', textAlign:'center' }}>
              <div style={{ fontSize:'2.5rem', marginBottom:'0.75rem' }}>🗺️</div>
              <p style={{ color:'#475569', fontSize:'0.875rem' }}>Select a state to explore its congressional districts</p>
            </div>
          )}

          {districts.map((d, i) => {
            const isActive = selected?.id === d.id;
            return (
              <button
                key={d.id}
                onClick={() => setSelected(isActive ? null : d)}
                className="animate-fade-up"
                aria-pressed={isActive}
                style={{
                  textAlign:'left', cursor:'pointer', padding:'1rem 1.125rem',
                  borderRadius:14,
                  background: isActive ? PARTY_BG[d.party] : 'rgba(255,255,255,0.03)',
                  border:`1.5px solid ${isActive ? PARTY_COLOR[d.party]+'55' : 'rgba(255,255,255,0.07)'}`,
                  transition:'all 0.25s ease',
                  animationDelay:`${i*60}ms`, opacity:0, animationFillMode:'forwards',
                  boxShadow: isActive ? `0 0 20px ${PARTY_COLOR[d.party]}22` : 'none',
                }}
                onMouseEnter={e => { if (!isActive) { e.currentTarget.style.borderColor='rgba(99,102,241,0.30)'; e.currentTarget.style.background='rgba(255,255,255,0.05)'; }}}
                onMouseLeave={e => { if (!isActive) { e.currentTarget.style.borderColor='rgba(255,255,255,0.07)'; e.currentTarget.style.background='rgba(255,255,255,0.03)'; }}}
              >
                <div style={{ fontFamily:'Outfit,sans-serif', fontWeight:700, fontSize:'0.85rem', color:'#e2e8f0', marginBottom:'0.3rem' }}>
                  {d.name}
                </div>
                <div style={{ fontSize:'0.78rem', color:'#64748b', marginBottom:'0.375rem' }}>{d.rep}</div>
                <div style={{ display:'flex', gap:'0.5rem', alignItems:'center' }}>
                  <span style={{
                    fontSize:'0.68rem', fontWeight:700, padding:'0.2rem 0.55rem',
                    borderRadius:999, letterSpacing:'0.04em', textTransform:'uppercase',
                    background: PARTY_BG[d.party],
                    color: PARTY_COLOR[d.party],
                    border:`1px solid ${PARTY_COLOR[d.party]}44`,
                  }}>{d.party}</span>
                  <span style={{ fontSize:'0.7rem', color:'#475569' }}>Next: {d.next}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Map */}
        <div style={{ borderRadius:18, overflow:'hidden', border:'1px solid rgba(99,102,241,0.18)', position:'relative', minHeight:380, background:'rgba(0,0,0,0.3)' }}>
          {/* Selected district info overlay */}
          {selected && (
            <div style={{
              position:'absolute', top:12, left:12, right:12, zIndex:10,
              background:'rgba(10,8,24,0.92)', backdropFilter:'blur(16px)',
              border:'1px solid rgba(99,102,241,0.30)', borderRadius:12,
              padding:'0.875rem 1.125rem',
              boxShadow:'0 8px 32px rgba(0,0,0,0.5)',
            }}>
              <div style={{ fontFamily:'Outfit,sans-serif', fontWeight:700, fontSize:'0.9rem', color:'#e2e8f0', marginBottom:'0.2rem' }}>
                📍 {selected.name}
              </div>
              <div style={{ fontSize:'0.8rem', color:'#94a3b8' }}>{selected.rep} · <span style={{ color: PARTY_COLOR[selected.party] }}>{selected.party}</span></div>
            </div>
          )}

          <iframe
            key={mapQuery}
            title={`Map — ${mapQuery}`}
            width="100%" height="100%"
            frameBorder="0" scrolling="no"
            src={mapUrl}
            style={{ position:'absolute', inset:0, width:'100%', height:'100%', filter:'hue-rotate(200deg) saturate(0.55) brightness(0.8)' }}
            aria-label={`Map showing ${mapQuery}`}
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};

export default ConstituencyMap;
