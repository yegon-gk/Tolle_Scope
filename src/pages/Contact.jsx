import { useState } from 'react'
import Footer from '../components/Footer'

const INFO = [
  { icon: '📍', label: 'Location',  value: 'Westlands, Nairobi, Kenya' },
  { icon: '📧', label: 'Email',     value: 'hello@tollescope.com' },
  { icon: '📞', label: 'Phone',     value: '+254 700 000 000' },
  { icon: '🕐', label: 'Hours',     value: 'Mon–Fri, 8am – 6pm EAT' },
]

export default function Contact() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', subject: 'General Inquiry', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const update = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }))

  const submit = () => {
    if (!form.email || !form.message) return
    setLoading(true)
    setTimeout(() => { setLoading(false); setSent(true) }, 1200)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* Header */}
      <section style={{ background: 'linear-gradient(135deg, var(--primary-light), var(--bg))', padding: '64px 0 48px', borderBottom: '1px solid var(--border)' }}>
        <div className="ts-container">
          <span className="ts-badge" style={{ marginBottom: 12, display: 'inline-block' }}>📬 Reach Out</span>
          <h1 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', marginBottom: 12 }}>Get in Touch</h1>
          <p style={{ color: 'var(--text2)', maxWidth: 500 }}>Have a story tip, partnership idea, or just want to say hello? We'd love to hear from you.</p>
        </div>
      </section>

      <section className="ts-section" style={{ flex: 1 }}>
        <div className="ts-container">
          <div className="ts-grid-2" style={{ gap: 60, alignItems: 'start' }}>

            {/* Info */}
            <div>
              <h2 style={{ fontSize: '1.4rem', marginBottom: 8 }}>Contact Information</h2>
              <p style={{ color: 'var(--text2)', marginBottom: 32, lineHeight: 1.8 }}>Our team typically responds within 24 hours. Don't hesitate to reach out — we're always happy to connect.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 40 }}>
                {INFO.map(i => (
                  <div key={i.label} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 10, background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{i.icon}</div>
                    <div>
                      <div style={{ fontSize: 12, color: 'var(--text3)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{i.label}</div>
                      <div style={{ fontSize: 14, color: 'var(--text)', marginTop: 2 }}>{i.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div style={{ height: 200, borderRadius: 'var(--radius)', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border)', fontSize: '2rem', flexDirection: 'column', gap: 8 }}>
                <span>🗺️</span>
                <span style={{ fontSize: 13, color: 'var(--text2)' }}>Westlands, Nairobi</span>
              </div>
            </div>

            {/* Form */}
            <div className="ts-card" style={{ padding: '32px 28px' }}>
              {sent ? (
                <div style={{ textAlign: 'center', padding: '40px 20px', animation: 'fadeUp 0.4s ease' }}>
                  <div style={{ fontSize: '3rem', marginBottom: 16 }}>✅</div>
                  <h3 style={{ fontFamily: 'DM Sans, sans-serif', marginBottom: 8 }}>Message Sent!</h3>
                  <p style={{ color: 'var(--text2)', fontSize: 14 }}>We'll get back to you within 24 hours. Thank you for reaching out!</p>
                  <button onClick={() => setSent(false)} className="ts-btn ts-btn-outline" style={{ marginTop: 20 }}>Send Another</button>
                </div>
              ) : (
                <>
                  <h3 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '1.1rem', fontWeight: 600, marginBottom: 24 }}>Send a Message</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                    <div>
                      <label className="ts-label">First Name</label>
                      <input className="ts-input" placeholder="Jane" value={form.firstName} onChange={update('firstName')} />
                    </div>
                    <div>
                      <label className="ts-label">Last Name</label>
                      <input className="ts-input" placeholder="Doe" value={form.lastName} onChange={update('lastName')} />
                    </div>
                  </div>
                  <div style={{ marginBottom: 12 }}>
                    <label className="ts-label">Email Address *</label>
                    <input className="ts-input" type="email" placeholder="jane@example.com" value={form.email} onChange={update('email')} />
                  </div>
                  <div style={{ marginBottom: 12 }}>
                    <label className="ts-label">Subject</label>
                    <select className="ts-input" value={form.subject} onChange={update('subject')}>
                      {['General Inquiry','Story Tip','Partnership','Media Request','Feedback','Other'].map(o => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div style={{ marginBottom: 20 }}>
                    <label className="ts-label">Message *</label>
                    <textarea className="ts-input" placeholder="Tell us what's on your mind..." value={form.message} onChange={update('message')} />
                  </div>
                  <button onClick={submit} className="ts-btn ts-btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '13px', fontSize: 15 }}
                    disabled={loading}>
                    {loading ? '⏳ Sending...' : 'Send Message →'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}