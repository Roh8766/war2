import React, { useState, useRef, useEffect } from 'react';

/* ── Simple inline markdown renderer (no extra deps) ─────────────── */
const renderMd = (text) => {
  return text.split('\n').map((line, i) => {
    if (line.startsWith('## ')) {
      return <div key={i} style={{ fontFamily:'Outfit,sans-serif', fontWeight:700, fontSize:'0.95rem', color:'#c7d2fe', margin:'0.1rem 0 0.4rem' }}>{line.slice(3)}</div>;
    }
    if (line.startsWith('• ')) {
      return <div key={i} style={{ paddingLeft:'0.5rem', fontSize:'0.8rem', color:'#94a3b8', margin:'0.1rem 0' }}>• {parseBold(line.slice(2))}</div>;
    }
    if (line.startsWith('✅') || line.startsWith('💡') || line.startsWith('🗳️') || line.startsWith('⚠️')) {
      return <div key={i} style={{ fontSize:'0.8rem', color:'#94a3b8', margin:'0.15rem 0' }}>{parseBold(line)}</div>;
    }
    if (line.trim() === '') return <div key={i} style={{ height:'0.35rem' }} />;
    return <div key={i} style={{ fontSize:'0.8rem', color:'#94a3b8', lineHeight:1.65, margin:'0.1rem 0' }}>{parseBold(line)}</div>;
  });
};

const parseBold = (text) => {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith('**') && p.endsWith('**')
      ? <strong key={i} style={{ color:'#e0e7ff', fontWeight:600 }}>{p.slice(2,-2)}</strong>
      : p
  );
};

/* ── Chat quick-reply chips ──────────────────────────────────────── */
const CHIPS = [
  { label:'📋 Register',      msg:'How do I register to vote?' },
  { label:'🪪 Voter ID',      msg:'What ID do I need to vote?' },
  { label:'📬 Mail-in vote',  msg:'How do I vote by mail?' },
  { label:'🏛️ Polling place', msg:'Where is my polling place?' },
  { label:'⏰ Early voting',  msg:'Tell me about early voting' },
  { label:'🧑‍💼 Candidates',    msg:'How do I research candidates?' },
];

const WELCOME = {
  id: 'w0', role: 'bot',
  text: "## 👋 Hi! I'm your Vote Guide\n\nAsk me anything about:\n\n• **Registration** — how & when to sign up\n• **Voter ID** — what you need to bring\n• **Mail-in voting** — absentee ballot guide\n• **Polling places** — find your location\n• **Early voting** — dates & benefits\n• **Candidates** — where to research\n\nTap a chip below or type your question! 🗳️",
};

const ChatBot = () => {
  const [open,    setOpen]    = useState(false);
  const [msgs,    setMsgs]    = useState([WELCOME]);
  const [input,   setInput]   = useState('');
  const [loading, setLoading] = useState(false);
  const [unread,  setUnread]  = useState(0);
  const bottomRef = useRef(null);
  const inputRef  = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:'smooth' }); }, [msgs, loading]);

  useEffect(() => {
    if (open) { setTimeout(() => inputRef.current?.focus(), 200); setUnread(0); }
  }, [open]);

  const send = async (override) => {
    const text = (override ?? input).trim();
    if (!text) return;
    setMsgs(prev => [...prev, { id: Date.now(), role:'user', text }]);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ message: text }),
      });
      if (!res.ok) throw new Error('err');
      const { response } = await res.json();
      setMsgs(prev => [...prev, { id: Date.now()+1, role:'bot', text: response }]);
      if (!open) setUnread(u => u+1);
    } catch {
      setMsgs(prev => [...prev, { id: Date.now()+1, role:'bot', text:'Sorry, I had trouble connecting. Please try again.' }]);
    } finally { setLoading(false); }
  };

  return (
    <>
      {/* ── Panel ────────────────────────────────────────── */}
      {open && (
        <div className="chat-panel" role="dialog" aria-label="Vote Guide Chatbot" aria-modal="true">

          {/* Header */}
          <div style={{ padding:'0.875rem 1.125rem', background:'linear-gradient(135deg,rgba(79,70,229,0.35),rgba(124,58,237,0.25))', borderBottom:'1px solid rgba(99,102,241,0.20)', display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0 }}>
            <div style={{ display:'flex', alignItems:'center', gap:'0.625rem' }}>
              <div style={{ width:36, height:36, borderRadius:'50%', background:'linear-gradient(135deg,#4f46e5,#7c3aed)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1rem', boxShadow:'0 0 12px rgba(99,102,241,0.4)' }}>🤖</div>
              <div>
                <div style={{ fontFamily:'Outfit,sans-serif', fontWeight:700, fontSize:'0.875rem', color:'#e2e8f0' }}>Vote Guide</div>
                <div style={{ fontSize:'0.68rem', color:'#4ade80', display:'flex', alignItems:'center', gap:'0.3rem' }}>
                  <span style={{ width:5, height:5, borderRadius:'50%', background:'#4ade80', display:'inline-block' }} /> Online — instant answers
                </div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chatbot"
              style={{ width:28, height:28, borderRadius:8, background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.10)', color:'#64748b', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', transition:'all 0.2s', fontSize:'0.875rem' }}
              onMouseEnter={e=>{ e.currentTarget.style.background='rgba(239,68,68,0.15)'; e.currentTarget.style.color='#f87171'; }}
              onMouseLeave={e=>{ e.currentTarget.style.background='rgba(255,255,255,0.05)'; e.currentTarget.style.color='#64748b'; }}
            >✕</button>
          </div>

          {/* Messages */}
          <div className="chat-messages">
            {msgs.map(m => (
              <div key={m.id} style={{ display:'flex', flexDirection:'column', alignItems: m.role==='user' ? 'flex-end' : 'flex-start' }}>
                {m.role === 'bot'
                  ? <div className="chat-bubble-bot">{renderMd(m.text)}</div>
                  : <div className="chat-bubble-user">{m.text}</div>
                }
              </div>
            ))}
            {loading && (
              <div style={{ display:'flex', alignItems:'center', gap:'0.25rem', padding:'0.75rem 1rem', background:'rgba(99,102,241,0.10)', border:'1px solid rgba(99,102,241,0.20)', borderRadius:'4px 16px 16px 16px', width:'fit-content' }}>
                <span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" />
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Chips */}
          <div style={{ padding:'0.5rem 0.75rem', display:'flex', gap:'0.35rem', flexWrap:'wrap', borderTop:'1px solid rgba(255,255,255,0.05)', flexShrink:0 }}>
            {CHIPS.map(c => (
              <button key={c.label} onClick={() => send(c.msg)}
                style={{ padding:'0.275rem 0.65rem', borderRadius:999, fontSize:'0.68rem', fontWeight:600, background:'rgba(99,102,241,0.10)', border:'1px solid rgba(99,102,241,0.22)', color:'#a5b4fc', cursor:'pointer', transition:'all 0.2s', whiteSpace:'nowrap' }}
                onMouseEnter={e=>{ e.currentTarget.style.background='rgba(99,102,241,0.22)'; }}
                onMouseLeave={e=>{ e.currentTarget.style.background='rgba(99,102,241,0.10)'; }}
              >{c.label}</button>
            ))}
          </div>

          {/* Input row */}
          <div style={{ padding:'0.75rem 0.875rem', borderTop:'1px solid rgba(99,102,241,0.15)', display:'flex', gap:'0.5rem', flexShrink:0 }}>
            <input ref={inputRef} type="text" value={input} onChange={e=>setInput(e.target.value)}
              onKeyDown={e=>{ if (e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); send(); }}}
              placeholder="Ask about voting, registration…"
              aria-label="Chat message input"
              maxLength={500}
              style={{ flex:1, padding:'0.575rem 0.875rem', borderRadius:10, background:'rgba(255,255,255,0.05)', border:'1px solid rgba(99,102,241,0.25)', color:'#e2e8f0', fontSize:'0.825rem', outline:'none', fontFamily:'Inter,sans-serif' }}
            />
            <button onClick={() => send()} disabled={!input.trim()||loading} aria-label="Send"
              style={{ width:36, height:36, borderRadius:9, background:(input.trim()&&!loading)?'linear-gradient(135deg,#4f46e5,#7c3aed)':'rgba(255,255,255,0.04)', border:'1px solid rgba(99,102,241,0.25)', color:(input.trim()&&!loading)?'#fff':'#475569', cursor:(input.trim()&&!loading)?'pointer':'not-allowed', display:'flex', alignItems:'center', justifyContent:'center', transition:'all 0.2s', flexShrink:0, fontSize:'0.9rem' }}
            >➤</button>
          </div>
        </div>
      )}

      {/* ── FAB ──────────────────────────────────────────── */}
      <button className="chat-fab" onClick={()=>setOpen(o=>!o)}
        aria-label={open ? 'Close vote guide' : 'Open vote guide chatbot'}
        title="Vote Guide"
      >
        <span style={{ color:'#fff', fontSize: open ? '1.1rem' : '1.4rem' }}>{open ? '✕' : '🤖'}</span>
        {!open && unread > 0 && (
          <span style={{ position:'absolute', top:-4, right:-4, width:18, height:18, borderRadius:'50%', background:'#ef4444', color:'#fff', fontSize:'0.6rem', fontWeight:700, display:'flex', alignItems:'center', justifyContent:'center', border:'2px solid #0a0818' }}>{unread}</span>
        )}
      </button>
    </>
  );
};

export default ChatBot;
