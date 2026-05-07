import { Link } from 'react-router-dom'

const COLS = [
  { title: 'Navigate', links: [['Home','/'],['About','/about'],['Blog','/blog'],['Media','/media'],['Contact','/contact']] },
  { title: 'Content',  links: [['Technology','#'],['Culture','#'],['Sustainability','#'],['Business','#'],['Science','#']] },
  { title: 'Company',  links: [['About Us','/about'],['Our Team','/about'],['Careers','#'],['Privacy Policy','#'],['Terms of Use','#']] },
]

export default function Footer() {
  return (
    <footer style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', marginTop: 'auto' }}>
      <div className="ts-container" style={{ padding: '56px 24px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40, marginBottom: 48 }}>

          {/* Brand */}
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🔭</div>
              <span style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.2rem', fontWeight: 700, color: 'var(--primary)' }}>TolleScope</span>
            </Link>
            <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.8, maxWidth: 280, marginBottom: 20 }}>
              Your premier destination for insightful articles, stunning media, and vibrant community conversations from Nairobi to the world.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              {['𝕏','in','fb','yt'].map(s => (
                <a key={s} href="#" style={{
                  width: 34, height: 34, borderRadius: 8, border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, color: 'var(--text2)', transition: 'all 0.15s',
                  background: 'var(--surface2)',
                }}>{s}</a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COLS.map(col => (
            <div key={col.title}>
              <h5 style={{ fontSize: 11, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 16 }}>{col.title}</h5>
              {col.links.map(([label, path]) => (
                <Link key={label} to={path} style={{
                  display: 'block', fontSize: 14, color: 'var(--text2)',
                  marginBottom: 10, transition: 'color 0.15s',
                }}
                onMouseEnter={e => e.target.style.color = 'var(--primary)'}
                onMouseLeave={e => e.target.style.color = 'var(--text2)'}
                >{label}</Link>
              ))}
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div style={{
          background: 'var(--primary-light)', borderRadius: 'var(--radius)',
          padding: '28px 32px', marginBottom: 40,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap',
        }}>
          <div>
            <h4 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.1rem', marginBottom: 4 }}>Stay in the loop</h4>
            <p style={{ fontSize: 13, color: 'var(--text2)' }}>Get our best stories delivered to your inbox weekly.</p>
          </div>
          <div style={{ display: 'flex', gap: 8, flex: 1, maxWidth: 420 }}>
            <input className="ts-input" placeholder="your@email.com" style={{ flex: 1 }} />
            <button className="ts-btn ts-btn-primary">Subscribe</button>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: 13, color: 'var(--text3)' }}>© 2025 TolleScope. All rights reserved. Made with ❤️ in Nairobi, Kenya.</p>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Privacy','Terms','Cookies'].map(t => (
              <a key={t} href="#" style={{ fontSize: 13, color: 'var(--text3)', transition: 'color 0.15s' }}
                onMouseEnter={e => e.target.style.color = 'var(--primary)'}
                onMouseLeave={e => e.target.style.color = 'var(--text3)'}
              >{t}</a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          footer .ts-container > div:first-child {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 600px) {
          footer .ts-container > div:first-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  )
}