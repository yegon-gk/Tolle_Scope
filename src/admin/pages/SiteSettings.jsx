import { useState } from 'react'

export default function SiteSettings() {
  const [settings, setSettings] = useState({
    siteName: 'TolleScope', tagline: 'Your World, Beautifully Told',
    email: 'hello@tollescope.com', language: 'English',
    chat: true, comments: true, newsletter: true,
  })
  const [saved, setSaved] = useState(false)

  const update = (key) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setSettings(prev => ({ ...prev, [key]: val }))
  }

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2500) }

  return (
    <div>
      <h1 style={{ fontSize: '1.6rem', marginBottom: 28 }}>Site Settings</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, maxWidth: 800 }}>

        {/* General */}
        <div className="ts-card" style={{ padding: '24px', gridColumn: '1 / -1' }}>
          <h3 style={{ fontFamily: 'DM Sans,sans-serif', fontWeight: 600, marginBottom: 20 }}>General</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div>
              <label className="ts-label">Site Name</label>
              <input className="ts-input" value={settings.siteName} onChange={update('siteName')} />
            </div>
            <div>
              <label className="ts-label">Tagline</label>
              <input className="ts-input" value={settings.tagline} onChange={update('tagline')} />
            </div>
            <div>
              <label className="ts-label">Contact Email</label>
              <input className="ts-input" type="email" value={settings.email} onChange={update('email')} />
            </div>
            <div>
              <label className="ts-label">Default Language</label>
              <select className="ts-input" value={settings.language} onChange={update('language')}>
                <option>English</option><option>Swahili</option><option>French</option>
              </select>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="ts-card" style={{ padding: '24px' }}>
          <h3 style={{ fontFamily: 'DM Sans,sans-serif', fontWeight: 600, marginBottom: 20 }}>Features</h3>
          {[['chat','Enable Live Chat'],['comments','Allow Comments'],['newsletter','Newsletter Signup']].map(([key, label]) => (
            <label key={key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border)', cursor: 'pointer' }}>
              <span style={{ fontSize: 14 }}>{label}</span>
              <div style={{ position: 'relative', width: 40, height: 22 }}>
                <input type="checkbox" checked={settings[key]} onChange={update(key)} style={{ opacity: 0, width: 0, height: 0, position: 'absolute' }} />
                <div style={{ position: 'absolute', inset: 0, borderRadius: 11, background: settings[key] ? 'var(--primary)' : 'var(--border)', transition: 'background 0.2s', cursor: 'pointer' }} onClick={() => setSettings(p => ({ ...p, [key]: !p[key] }))}>
                  <div style={{ position: 'absolute', top: 2, left: settings[key] ? 20 : 2, width: 18, height: 18, borderRadius: '50%', background: '#fff', transition: 'left 0.2s' }} />
                </div>
              </div>
            </label>
          ))}
        </div>

        {/* Danger zone */}
        <div className="ts-card" style={{ padding: '24px', border: '1px solid #f09595' }}>
          <h3 style={{ fontFamily: 'DM Sans,sans-serif', fontWeight: 600, marginBottom: 8, color: '#a32d2d' }}>Danger Zone</h3>
          <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 16 }}>These actions are irreversible. Proceed with caution.</p>
          <button style={{ display: 'block', width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #f09595', background: 'none', color: '#a32d2d', fontSize: 13, cursor: 'pointer', marginBottom: 8 }}>Clear All Cache</button>
          <button style={{ display: 'block', width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #f09595', background: '#fcebeb', color: '#a32d2d', fontSize: 13, cursor: 'pointer', fontWeight: 600 }}>⚠️ Reset to Defaults</button>
        </div>

        {/* Save button */}
        <div style={{ gridColumn: '1 / -1' }}>
          <button onClick={save} className="ts-btn ts-btn-primary" style={{ padding: '12px 32px', fontSize: 15 }}>
            {saved ? '✅ Settings Saved!' : 'Save Settings'}
          </button>
        </div>
      </div>
    </div>
  )
}