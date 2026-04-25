import React, { useState, useEffect } from 'react';

const STATES = ["California","New York","Texas","Florida","Illinois","Pennsylvania","Ohio","Georgia","North Carolina","Michigan"];

const ALL_CANDIDATES = [
  { id:'ca-1', state:'California', name:'Elena Reyes',    party:'Democrat',     office:'Governor',  avatar:'ER', color:'#3b82f6', bg:'rgba(59,130,246,0.15)', policies:['Climate Action','Housing Reform','Universal Healthcare'], bio:'Former State Senator with 12 years of service, champion of renewable energy.' },
  { id:'ca-2', state:'California', name:'Marcus Thorn',   party:'Republican',   office:'Governor',  avatar:'MT', color:'#ef4444', bg:'rgba(239,68,68,0.15)',   policies:['Tax Cuts','Public Safety','Business Growth'],             bio:'Entrepreneur and retired military officer focused on economic development.' },
  { id:'ca-3', state:'California', name:'Priya Singh',    party:'Independent',  office:'Senator',   avatar:'PS', color:'#8b5cf6', bg:'rgba(139,92,246,0.15)',  policies:['Tech Regulation','Education','Healthcare Access'],         bio:'Tech policy expert advocating for balanced innovation and privacy rights.' },
  { id:'ny-1', state:'New York',   name:'James O\'Brien', party:'Democrat',     office:'Governor',  avatar:'JO', color:'#3b82f6', bg:'rgba(59,130,246,0.15)', policies:['Transit Reform','Affordable Housing','Education'],          bio:'Mayor of Buffalo for 8 years, known for urban renewal initiatives.' },
  { id:'ny-2', state:'New York',   name:'Susan Park',     party:'Republican',   office:'Senator',   avatar:'SP', color:'#ef4444', bg:'rgba(239,68,68,0.15)',   policies:['Tax Relief','Small Business','Law Enforcement'],           bio:'Former District Attorney focused on community safety.' },
  { id:'tx-1', state:'Texas',      name:'Carlos Vega',    party:'Democrat',     office:'Governor',  avatar:'CV', color:'#3b82f6', bg:'rgba(59,130,246,0.15)', policies:['Border Policy','Energy Transition','Education Funding'],   bio:'Harris County Commissioner advocating for working families.' },
  { id:'tx-2', state:'Texas',      name:'Roy Henderson',  party:'Republican',   office:'Governor',  avatar:'RH', color:'#ef4444', bg:'rgba(239,68,68,0.15)',   policies:['Energy Independence','Second Amendment','Lower Taxes'],    bio:'Oil executive turned politician promoting Texas energy dominance.' },
  { id:'fl-1', state:'Florida',    name:'Maria Costa',    party:'Democrat',     office:'Governor',  avatar:'MC', color:'#3b82f6', bg:'rgba(59,130,246,0.15)', policies:['Environment','Tourism','Education'],                       bio:'Environmental lawyer focused on protecting Florida\'s coastlines.' },
  { id:'fl-2', state:'Florida',    name:'Brad Wilson',    party:'Republican',   office:'Senator',   avatar:'BW', color:'#ef4444', bg:'rgba(239,68,68,0.15)',   policies:['Economy','Immigration','Military'],                        bio:'Veteran and businessman with 20 years of community leadership.' },
  { id:'il-1', state:'Illinois',   name:'Ana Morales',    party:'Democrat',     office:'Governor',  avatar:'AM', color:'#3b82f6', bg:'rgba(59,130,246,0.15)', policies:['Criminal Justice Reform','Healthcare','Jobs'],             bio:'Chicago City Councilwoman driving progressive criminal justice reform.' },
  { id:'il-2', state:'Illinois',   name:'Scott Adler',    party:'Republican',   office:'Senator',   avatar:'SA', color:'#ef4444', bg:'rgba(239,68,68,0.15)',   policies:['Fiscal Responsibility','Rural Development','Safety'],      bio:'Former state treasurer focused on reducing government waste.' },
];

const PARTIES = ['All', 'Democrat', 'Republican', 'Independent'];

const CandidateCards = () => {
  const [state,  setState]  = useState('');
  const [filter, setFilter] = useState('All');

  const visible = ALL_CANDIDATES.filter(c => {
    const matchState  = !state  || c.state  === state;
    const matchParty  = filter === 'All' || c.party === filter;
    return matchState && matchParty;
  });

  return (
    <div>
      {/* Filters */}
      <div style={{ display:'flex', flexWrap:'wrap', gap:'0.875rem', marginBottom:'2rem', alignItems:'center' }}>
        {/* State */}
        <select
          id="cand-state"
          className="input-dark"
          value={state}
          onChange={e => setState(e.target.value)}
          aria-label="Filter candidates by state"
          style={{ width:'auto', minWidth:180, backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat:'no-repeat', backgroundPosition:'right 0.875rem center' }}
        >
          <option value="">All States</option>
          {STATES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>

        {/* Party filter */}
        <div style={{ display:'flex', gap:'0.5rem' }}>
          {PARTIES.map(p => {
            const col = p === 'Democrat' ? '#3b82f6' : p === 'Republican' ? '#ef4444' : p === 'Independent' ? '#8b5cf6' : '#64748b';
            const active = filter === p;
            return (
              <button
                key={p}
                onClick={() => setFilter(p)}
                aria-pressed={active}
                style={{
                  padding:'0.425rem 0.875rem', borderRadius:999,
                  fontFamily:'Outfit,sans-serif', fontWeight:600, fontSize:'0.8rem',
                  cursor:'pointer', transition:'all 0.2s',
                  background: active ? `${col}22` : 'rgba(255,255,255,0.04)',
                  color: active ? col : '#64748b',
                  border: `1.5px solid ${active ? col+'55' : 'rgba(255,255,255,0.08)'}`,
                  boxShadow: active ? `0 0 14px ${col}22` : 'none',
                }}
              >{p}</button>
            );
          })}
        </div>

        {/* Count */}
        <div style={{ marginLeft:'auto', fontSize:'0.8rem', color:'#475569' }}>
          {visible.length} candidate{visible.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Cards grid */}
      {visible.length === 0 ? (
        <div className="glass" style={{ padding:'3rem', textAlign:'center' }}>
          <div style={{ fontSize:'2.5rem', marginBottom:'0.75rem' }}>🔍</div>
          <p style={{ color:'#475569' }}>No candidates match your filters.</p>
        </div>
      ) : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:'1.25rem' }}>
          {visible.map((c, i) => (
            <div
              key={c.id}
              className="card-3d animate-fade-up"
              style={{ height:260, animationDelay:`${i*70}ms`, opacity:0, animationFillMode:'forwards' }}
              aria-label={`${c.name} — hover to see policies`}
            >
              <div className="card-inner" style={{ height:'100%' }}>

                {/* FRONT */}
                <div className="card-front glass-card" style={{ background:'rgba(15,12,41,0.85)', display:'flex', flexDirection:'column' }}>
                  {/* Avatar */}
                  <div style={{ display:'flex', alignItems:'flex-start', gap:'1rem', marginBottom:'1rem' }}>
                    <div style={{
                      width:56, height:56, borderRadius:16, flexShrink:0,
                      background:`linear-gradient(135deg,${c.color}33,${c.color}66)`,
                      border:`2px solid ${c.color}55`,
                      display:'flex', alignItems:'center', justifyContent:'center',
                      fontFamily:'Outfit,sans-serif', fontWeight:800, fontSize:'1.1rem',
                      color:c.color,
                      boxShadow:`0 0 16px ${c.color}22`,
                    }}>{c.avatar}</div>
                    <div style={{ flex:1 }}>
                      <h3 style={{ fontFamily:'Outfit,sans-serif', fontWeight:800, fontSize:'1.05rem', color:'#e2e8f0', margin:'0 0 0.2rem' }}>{c.name}</h3>
                      <p style={{ fontSize:'0.78rem', color:'#64748b', margin:'0 0 0.5rem' }}>{c.office} · {c.state}</p>
                      <span style={{
                        fontSize:'0.68rem', fontWeight:700, padding:'0.2rem 0.625rem',
                        borderRadius:999, textTransform:'uppercase', letterSpacing:'0.04em',
                        background:c.bg, color:c.color, border:`1px solid ${c.color}44`,
                      }}>{c.party}</span>
                    </div>
                  </div>

                  <p style={{ fontSize:'0.82rem', color:'#64748b', lineHeight:1.6, flex:1 }}>{c.bio}</p>

                  <div style={{ marginTop:'auto', paddingTop:'0.75rem', borderTop:'1px solid rgba(255,255,255,0.06)', fontSize:'0.72rem', color:'#334155', display:'flex', alignItems:'center', gap:'0.375rem' }}>
                    <span>🖱️</span> Hover to see key policies
                  </div>
                </div>

                {/* BACK */}
                <div className="card-back" style={{ background:`linear-gradient(145deg,${c.color}18,rgba(15,12,41,0.95))`, border:`1px solid ${c.color}44`, display:'flex', flexDirection:'column', justifyContent:'center', gap:'0.75rem' }}>
                  <div style={{ fontFamily:'Outfit,sans-serif', fontWeight:800, fontSize:'1rem', color:c.color, marginBottom:'0.5rem' }}>
                    🗳️ Key Policies
                  </div>
                  {c.policies.map((p, pi) => (
                    <div key={pi} style={{ display:'flex', alignItems:'center', gap:'0.625rem', padding:'0.625rem 0.875rem', background:`${c.color}11`, border:`1px solid ${c.color}33`, borderRadius:10 }}>
                      <span style={{ color:c.color, fontSize:'1rem', flexShrink:0 }}>
                        {['🌿','🏠','💊','🚇','📚','⚖️','💰'][pi % 7]}
                      </span>
                      <span style={{ fontFamily:'Outfit,sans-serif', fontWeight:600, fontSize:'0.85rem', color:'#e2e8f0' }}>{p}</span>
                    </div>
                  ))}
                  <div style={{ fontSize:'0.72rem', color:'#334155', marginTop:'auto', textAlign:'center' }}>
                    Visit ballotpedia.org for full details
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CandidateCards;
