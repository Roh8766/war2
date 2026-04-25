import React, { useState } from 'react';
import Timeline from './Timeline';
import MapLocator from './MapLocator';

const STATES = [
  "California","New York","Texas","Florida","Illinois",
  "Pennsylvania","Ohio","Georgia","North Carolina","Michigan",
];

const CITY_MAP = {
  "California":     ["Los Angeles","San Francisco","San Diego","Sacramento"],
  "New York":       ["New York City","Buffalo","Rochester","Albany"],
  "Texas":          ["Houston","Austin","Dallas","San Antonio"],
  "Florida":        ["Miami","Orlando","Tampa","Jacksonville"],
  "Illinois":       ["Chicago","Springfield","Peoria","Rockford"],
  "Pennsylvania":   ["Philadelphia","Pittsburgh","Harrisburg","Allentown"],
  "Ohio":           ["Columbus","Cleveland","Cincinnati","Dayton"],
  "Georgia":        ["Atlanta","Savannah","Augusta","Columbus"],
  "North Carolina": ["Charlotte","Raleigh","Greensboro","Durham"],
  "Michigan":       ["Detroit","Grand Rapids","Lansing","Ann Arbor"],
};

const VOTER_OPTIONS = [
  { value: 'unregistered', label: 'Not Registered', icon: '📋', desc: "I haven't registered yet" },
  { value: 'registered',   label: 'Registered',     icon: '✅', desc: 'My registration is active' },
  { value: 'unsure',       label: "I'm Not Sure",   icon: '🤔', desc: "I want to double-check" },
];

const STEP_LABELS = ['Location', 'Timeline', 'Polling Place'];

const stepIcon = s => ['📍','📅','🏛️'][s - 1];

const Wizard = () => {
  const [step, setStep]           = useState(1);
  const [formData, setFormData]   = useState({ state: '', city: '', voterStatus: 'unsure' });
  const [timelineData, setTimeline] = useState([]);
  const [pollingPlace, setPolling]  = useState(null);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');

  const canProceed = formData.state && formData.city;

  const handleNext = async () => {
    setError('');
    if (step === 1) {
      if (!canProceed) return;
      setLoading(true);
      try {
        const [tlRes, ppRes] = await Promise.all([
          fetch('/api/timeline', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
          }),
          fetch('/api/polling_place', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ state: formData.state, city: formData.city }),
          }),
        ]);
        if (!tlRes.ok || !ppRes.ok) throw new Error('API error');
        setTimeline(await tlRes.json());
        setPolling(await ppRes.json());
        setStep(2);
      } catch {
        setError('Something went wrong. Please try again.');
      } finally {
        setLoading(false);
      }
      return;
    }
    if (step < 3) setStep(s => s + 1);
  };

  const handlePrev = () => step > 1 && setStep(s => s - 1);

  return (
    <div className="glass-card" style={{ overflow: 'hidden' }}>

      {/* ── Header / Progress ─────────────────────────────── */}
      <div style={{
        padding: '2rem 2rem 1.5rem',
        background: 'linear-gradient(135deg,rgba(79,70,229,0.25),rgba(124,58,237,0.20))',
        borderBottom: '1px solid rgba(99,102,241,0.20)',
      }}>
        <h2 style={{ fontFamily:'Outfit,sans-serif', fontWeight:800, fontSize:'1.5rem', color:'#e2e8f0', marginBottom:'0.25rem' }}>
          Smart Election Wizard
        </h2>
        <p style={{ color:'#64748b', fontSize:'0.875rem', marginBottom:'1.75rem' }}>
          Personalized election info in 3 simple steps.
        </p>

        {/* Step bubbles */}
        <div style={{ display:'flex', alignItems:'center', gap:0 }}>
          {STEP_LABELS.map((label, idx) => {
            const num = idx + 1;
            const active = step === num;
            const done   = step > num;
            return (
              <React.Fragment key={num}>
                <div style={{ display:'flex', flexDirection:'column', alignItems:'center', flex:1 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius:'50%',
                    display:'flex', alignItems:'center', justifyContent:'center',
                    fontWeight:700, fontSize:'1rem',
                    background: done  ? 'linear-gradient(135deg,#4f46e5,#7c3aed)' :
                                active ? 'linear-gradient(135deg,#818cf8,#c084fc)' :
                                         'rgba(255,255,255,0.06)',
                    border: active ? '2px solid rgba(129,140,248,0.6)' :
                            done   ? '2px solid rgba(79,70,229,0.4)'  :
                                     '2px solid rgba(255,255,255,0.08)',
                    color: (done || active) ? '#fff' : '#475569',
                    boxShadow: active ? '0 0 20px rgba(99,102,241,0.5)' : 'none',
                    transition:'all 0.4s ease',
                  }}>
                    {done ? '✓' : stepIcon(num)}
                  </div>
                  <span style={{ fontSize:'0.7rem', fontWeight:600, marginTop:'0.375rem',
                    color: active ? '#a5b4fc' : done ? '#6366f1' : '#475569',
                    letterSpacing:'0.04em', textTransform:'uppercase' }}>
                    {label}
                  </span>
                </div>
                {idx < 2 && (
                  <div style={{
                    flex:2, height:2, borderRadius:1,
                    background: step > num ? 'linear-gradient(90deg,#4f46e5,#7c3aed)' : 'rgba(255,255,255,0.06)',
                    transition:'background 0.5s ease', marginBottom:'1.25rem',
                  }} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* ── Step Content ──────────────────────────────────── */}
      <div style={{ padding:'2rem', minHeight:380 }}>

        {/* Step 1 — Location & Status */}
        {step === 1 && (
          <div className="animate-slide-right">
            <h3 style={{ fontFamily:'Outfit,sans-serif', fontWeight:700, fontSize:'1.25rem', color:'#e2e8f0', marginBottom:'1.5rem' }}>
              📍 Where are you voting?
            </h3>
            <div style={{ display:'flex', flexDirection:'column', gap:'1.25rem' }}>

              {/* State */}
              <div>
                <label htmlFor="state" style={{ display:'block', fontSize:'0.825rem', fontWeight:600, color:'#94a3b8', marginBottom:'0.5rem', letterSpacing:'0.04em', textTransform:'uppercase' }}>
                  State <span style={{ color:'#f87171' }}>*</span>
                </label>
                <select
                  id="state" className="input-dark"
                  value={formData.state}
                  onChange={e => setFormData({ ...formData, state: e.target.value, city: '' })}
                  aria-required="true"
                  style={{ backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat:'no-repeat', backgroundPosition:'right 1rem center' }}
                >
                  <option value="">Select a state…</option>
                  {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              {/* City */}
              <div>
                <label htmlFor="city" style={{ display:'block', fontSize:'0.825rem', fontWeight:600, color:'#94a3b8', marginBottom:'0.5rem', letterSpacing:'0.04em', textTransform:'uppercase' }}>
                  City <span style={{ color:'#f87171' }}>*</span>
                </label>
                <select
                  id="city" className="input-dark"
                  disabled={!formData.state}
                  value={formData.city}
                  onChange={e => setFormData({ ...formData, city: e.target.value })}
                  aria-required="true"
                  style={{ opacity: formData.state ? 1 : 0.4, cursor: formData.state ? 'pointer' : 'not-allowed', backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat:'no-repeat', backgroundPosition:'right 1rem center' }}
                >
                  <option value="">{formData.state ? 'Select a city…' : 'Select state first'}</option>
                  {formData.state && CITY_MAP[formData.state]?.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {/* Voter Status */}
              <div>
                <p style={{ fontSize:'0.825rem', fontWeight:600, color:'#94a3b8', marginBottom:'0.75rem', letterSpacing:'0.04em', textTransform:'uppercase' }}>
                  Your Voter Status
                </p>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'0.75rem' }}>
                  {VOTER_OPTIONS.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => setFormData({ ...formData, voterStatus: opt.value })}
                      aria-pressed={formData.voterStatus === opt.value}
                      style={{
                        padding:'1rem 0.75rem', borderRadius:14, border:'2px solid',
                        borderColor: formData.voterStatus === opt.value ? 'rgba(129,140,248,0.6)' : 'rgba(255,255,255,0.08)',
                        background: formData.voterStatus === opt.value ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.03)',
                        cursor:'pointer', transition:'all 0.25s',
                        textAlign:'center',
                        boxShadow: formData.voterStatus === opt.value ? '0 0 16px rgba(99,102,241,0.25)' : 'none',
                      }}
                    >
                      <div style={{ fontSize:'1.5rem', marginBottom:'0.375rem' }}>{opt.icon}</div>
                      <div style={{ fontFamily:'Outfit,sans-serif', fontWeight:700, fontSize:'0.8rem', color: formData.voterStatus === opt.value ? '#a5b4fc' : '#64748b' }}>
                        {opt.label}
                      </div>
                      <div style={{ fontSize:'0.7rem', color:'#475569', marginTop:'0.2rem' }}>{opt.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2 — Timeline */}
        {step === 2 && (
          <div className="animate-slide-right">
            <h3 style={{ fontFamily:'Outfit,sans-serif', fontWeight:700, fontSize:'1.25rem', color:'#e2e8f0', marginBottom:'1.5rem' }}>
              📅 Your Election Timeline
            </h3>
            {loading ? (
              <div style={{ display:'flex', justifyContent:'center', alignItems:'center', height:200 }}>
                <div style={{
                  width:48, height:48, borderRadius:'50%',
                  border:'3px solid rgba(99,102,241,0.2)',
                  borderTopColor:'#818cf8',
                  animation:'spin-slow 0.8s linear infinite',
                }} />
              </div>
            ) : <Timeline events={timelineData} />}
          </div>
        )}

        {/* Step 3 — Polling Place */}
        {step === 3 && (
          <div className="animate-slide-right">
            <h3 style={{ fontFamily:'Outfit,sans-serif', fontWeight:700, fontSize:'1.25rem', color:'#e2e8f0', marginBottom:'1.5rem' }}>
              🏛️ Your Polling Place
            </h3>
            {pollingPlace
              ? <MapLocator pollingPlace={pollingPlace} />
              : <p style={{ color:'#64748b' }}>Loading your polling location…</p>}
          </div>
        )}

        {/* Error */}
        {error && (
          <div style={{
            marginTop:'1rem', padding:'0.75rem 1rem', borderRadius:10,
            background:'rgba(239,68,68,0.12)', border:'1px solid rgba(239,68,68,0.30)',
            color:'#fca5a5', fontSize:'0.875rem',
          }}>
            ⚠️ {error}
          </div>
        )}
      </div>

      {/* ── Footer Buttons ────────────────────────────────── */}
      <div style={{
        padding:'1.25rem 2rem',
        borderTop:'1px solid rgba(99,102,241,0.12)',
        display:'flex', justifyContent:'space-between', alignItems:'center',
        background:'rgba(0,0,0,0.15)',
      }}>
        <button
          onClick={handlePrev}
          disabled={step === 1}
          className="btn-ghost"
          aria-label="Previous step"
        >
          ← Back
        </button>

        {step < 3 ? (
          <button
            onClick={handleNext}
            disabled={step === 1 && !canProceed}
            className="btn-primary"
            aria-label="Next step"
          >
            {loading ? (
              <span style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
                <span style={{ width:16, height:16, borderRadius:'50%', border:'2px solid rgba(255,255,255,0.3)', borderTopColor:'#fff', animation:'spin-slow 0.8s linear infinite', display:'inline-block' }} />
                Loading…
              </span>
            ) : 'Continue →'}
          </button>
        ) : (
          <button
            onClick={() => { setStep(1); setFormData({ state:'', city:'', voterStatus:'unsure' }); setTimeline([]); setPolling(null); }}
            className="btn-primary"
            aria-label="Restart wizard"
          >
            🔄 Start Over
          </button>
        )}
      </div>
    </div>
  );
};

export default Wizard;
