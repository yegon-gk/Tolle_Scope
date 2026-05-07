import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const LINKS = [
  { label: 'Home',    path: '/' },
  { label: 'About',   path: '/about' },
  { label: 'Blog',    path: '/blog' },
  { label: 'Media',   path: '/media' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location])

  const toggleTheme = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
  }

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)

  return (
    <>
      <nav style={{
        position: 'sticky', top: 0, zIndex: 200,
        background: scrolled ? 'var(--surface)' : 'var(--surface)',
        borderBottom: '1px solid var(--border)',
        boxShadow: scrolled ? 'var(--shadow)' : 'none',
        transition: 'all 0.3s',
        height: 'var(--nav-h)',
      }}>
        <div className="ts-container" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'var(--primary)', display: 'flex',
              alignItems: 'center', justifyContent: 'center', fontSize: 18,
            }}>🔭</div>
            <div>
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.15rem', fontWeight: 700, color: 'var(--primary)', lineHeight: 1 }}>Security Lab ~ Kenya</div>
              <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: 1, textTransform: 'uppercase' }}>Media & Stories</div>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="nav-desktop" style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {LINKS.map(l => (
              <Link key={l.path} to={l.path} style={{
                padding: '7px 16px', borderRadius: 8, fontSize: 14,
                fontWeight: isActive(l.path) ? 600 : 400,
                color: isActive(l.path) ? '#fff' : 'var(--text2)',
                background: isActive(l.path) ? 'var(--primary)' : 'transparent',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => { if (!isActive(l.path)) e.target.style.background = 'var(--surface2)'; e.target.style.color = 'var(--text)' }}
              onMouseLeave={e => { if (!isActive(l.path)) { e.target.style.background = 'transparent'; e.target.style.color = 'var(--text2)' } }}
              >
                {l.label}
              </Link>
            ))}
            <Link to="/admin" style={{
              padding: '7px 16px', borderRadius: 8, fontSize: 14,
              color: 'var(--text2)', border: '1px solid var(--border)',
              marginLeft: 8, transition: 'all 0.15s',
            }}>⚙ Admin</Link>
            <button onClick={toggleTheme} style={{
              marginLeft: 8, width: 38, height: 38, borderRadius: 10,
              border: '1px solid var(--border)', background: 'var(--surface2)',
              fontSize: 17, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{dark ? '☀️' : '🌙'}</button>
          </div>

          {/* Mobile right side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} className="nav-mobile">
            <button onClick={toggleTheme} style={{
              width: 36, height: 36, borderRadius: 8, border: '1px solid var(--border)',
              background: 'var(--surface2)', fontSize: 16,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{dark ? '☀️' : '🌙'}</button>
            <button onClick={() => setMenuOpen(!menuOpen)} style={{
              width: 36, height: 36, borderRadius: 8, border: '1px solid var(--border)',
              background: 'var(--surface2)', display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: 5,
            }}>
              {[0,1,2].map(i => (
                <span key={i} style={{
                  display: 'block', width: 18, height: 2,
                  background: 'var(--text)', borderRadius: 2,
                  transition: 'all 0.2s',
                  transform: menuOpen && i === 0 ? 'rotate(45deg) translate(5px,5px)' :
                             menuOpen && i === 2 ? 'rotate(-45deg) translate(5px,-5px)' : 'none',
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}/>
              ))}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: 'var(--nav-h)', left: 0, right: 0, zIndex: 199,
          background: 'var(--surface)', borderBottom: '1px solid var(--border)',
          padding: '12px 16px 20px', animation: 'slideDown 0.2s ease',
          boxShadow: 'var(--shadow)',
        }}>
          {LINKS.map(l => (
            <Link key={l.path} to={l.path} style={{
              display: 'block', padding: '12px 16px', borderRadius: 8,
              fontSize: 15, fontWeight: isActive(l.path) ? 600 : 400,
              color: isActive(l.path) ? '#fff' : 'var(--text)',
              background: isActive(l.path) ? 'var(--primary)' : 'transparent',
              marginBottom: 2,
            }}>{l.label}</Link>
          ))}
          <Link to="/admin" style={{
            display: 'block', padding: '12px 16px', borderRadius: 8,
            fontSize: 15, color: 'var(--text)', marginBottom: 2,
          }}>⚙ Admin</Link>
        </div>
      )}

      <style>{`
        .nav-mobile { display: none !important; }
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile { display: flex !important; }
        }
      `}</style>
    </>
  )
}