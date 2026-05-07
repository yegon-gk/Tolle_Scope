import { useState, useRef, useEffect } from 'react'

const REPLIES = [
  'Thanks for reaching out! 😊 How can we help you today?',
  'Great question! Our team will follow up with you shortly.',
  'You can also email us directly at hello@tollescope.com.',
  'We publish new articles every week — stay tuned!',
  'Is there anything else I can help you with?',
]

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'bot', text: '👋 Hello! Welcome to TolleScope. How can we help you today?' },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, typing])

  const send = () => {
    if (!input.trim()) return
    const userMsg = input.trim()
    setInput('')
    setMessages(prev => [...prev, { from: 'user', text: userMsg }])
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages(prev => [...prev, { from: 'bot', text: REPLIES[Math.floor(Math.random() * REPLIES.length)] }])
    }, 1000)
  }

  return (
    <>
      {/* Chat panel */}
      {open && (
        <div style={{
          position: 'fixed', bottom: 90, right: 24, zIndex: 300,
          width: 320, background: 'var(--surface)',
          border: '1px solid var(--border)', borderRadius: 16,
          boxShadow: '0 8px 40px rgba(0,0,0,0.2)',
          display: 'flex', flexDirection: 'column',
          animation: 'fadeUp 0.25s ease',
          maxHeight: '80vh',
        }}>
          {/* Header */}
          <div style={{ background: 'var(--primary)', borderRadius: '16px 16px 0 0', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#4FFFB0', animation: 'pulse 2s infinite' }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 14, color: '#fff' }}>TolleScope Support</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.75)' }}>Online now</div>
            </div>
            <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', color: '#fff', fontSize: 18, cursor: 'pointer', opacity: 0.8 }}>✕</button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: 14, display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 300 }}>
            {messages.map((msg, i) => (
              <div key={i} style={{
                maxWidth: '80%', padding: '9px 13px', borderRadius: 12, fontSize: 13, lineHeight: 1.5,
                alignSelf: msg.from === 'user' ? 'flex-end' : 'flex-start',
                background: msg.from === 'user' ? 'var(--primary)' : 'var(--surface2)',
                color: msg.from === 'user' ? '#fff' : 'var(--text)',
                borderRadius: msg.from === 'user' ? '12px 2px 12px 12px' : '2px 12px 12px 12px',
              }}>{msg.text}</div>
            ))}
            {typing && (
              <div style={{ alignSelf: 'flex-start', background: 'var(--surface2)', padding: '9px 14px', borderRadius: '2px 12px 12px 12px', fontSize: 20, color: 'var(--text2)' }}>
                <span style={{ animation: 'pulse 1s infinite' }}>•••</span>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div style={{ padding: 10, borderTop: '1px solid var(--border)', display: 'flex', gap: 8 }}>
            <input
              className="ts-input"
              placeholder="Type a message..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              style={{ flex: 1, padding: '9px 12px', fontSize: 13 }}
            />
            <button onClick={send} className="ts-btn ts-btn-primary" style={{ padding: '9px 14px', fontSize: 13 }}>Send</button>
          </div>
        </div>
      )}

      {/* FAB */}
      <button onClick={() => setOpen(!open)} style={{
        position: 'fixed', bottom: 24, right: 24, zIndex: 300,
        width: 54, height: 54, borderRadius: '50%',
        background: 'var(--primary)', color: '#fff',
        border: 'none', fontSize: 22, cursor: 'pointer',
        boxShadow: '0 4px 20px rgba(29,158,117,0.5)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'transform 0.2s',
        transform: open ? 'rotate(180deg)' : 'scale(1)',
      }}>
        {open ? '✕' : '💬'}
      </button>
    </>
  )
}