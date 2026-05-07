import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

const FEATURES = [
  { icon: '✍️', title: 'Rich Articles', desc: 'Curated long-form content across technology, culture, science, and society — written by experts.' },
  { icon: '📸', title: 'Media Gallery', desc: 'Stunning photos and videos with likes, comments, and sharing built in.' },
  { icon: '💬', title: 'Live Chat', desc: 'Connect with our team in real-time. Get answers and build connections instantly.' },
  { icon: '🌙', title: 'Dark & Light Mode', desc: 'Your eyes, your rules. Beautiful themes that adapt to your preference.' },
  { icon: '📱', title: 'Fully Responsive', desc: 'Perfectly optimized for every screen size — desktop, tablet and mobile.' },
  { icon: '⚡', title: 'Admin Dashboard', desc: 'Powerful tools for managing content, media, comments and users.' },
]

const POSTS = [
  { emoji: '🌍', tag: 'Technology',     title: 'The Future of AI in Everyday Life',         author: 'Sarah M.', date: 'May 2025', mins: 5,  bg: '#e1f5ee' },
  { emoji: '🎨', tag: 'Culture',        title: 'Design Trends That Defined 2025',           author: 'James O.', date: 'Apr 2025', mins: 4,  bg: '#faeeda' },
  { emoji: '🌿', tag: 'Sustainability', title: 'Green Cities: Building Tomorrow Today',      author: 'Amara K.', date: 'Mar 2025', mins: 6,  bg: '#fcebeb' },
]

const STATS = [
  { value: '48+',  label: 'Articles Published' },
  { value: '12K',  label: 'Monthly Readers' },
  { value: '214',  label: 'Media Files' },
  { value: '98%',  label: 'Reader Satisfaction' },
]

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* ── Hero ── */}
      <section style={{
        background: 'linear-gradient(135deg, var(--primary-light) 0%, var(--bg) 60%)',
        padding: '100px 0 80px', borderBottom: '1px solid var(--border)',
      }}>
        <div className="ts-container">
          <div style={{ maxWidth: 680, animation: 'fadeUp 0.6s ease' }}>
            <span className="ts-badge" style={{ marginBottom: 20, display: 'inline-block' }}>🔭 Welcome to TolleScope</span>
            <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 700, lineHeight: 1.1, marginBottom: 24, color: 'var(--text)' }}>
              Your World,<br />
              <span style={{ color: 'var(--primary)' }}>Beautifully Told</span>
            </h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--text2)', lineHeight: 1.8, marginBottom: 36, maxWidth: 540 }}>
              TolleScope is your premier destination for insightful articles, stunning media, and vibrant community conversations — straight from Nyambugo to the world.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/blog" className="ts-btn ts-btn-primary" style={{ fontSize: 15, padding: '13px 28px' }}>Explore Articles →</Link>
              <Link to="/media" className="ts-btn ts-btn-outline" style={{ fontSize: 15, padding: '13px 28px' }}>View Media</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section style={{ background: 'var(--primary)', padding: '36px 0' }}>
        <div className="ts-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24 }}>
            {STATS.map(s => (
              <div key={s.label} style={{ textAlign: 'center', color: '#fff' }}>
                <div style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'Playfair Display, serif' }}>{s.value}</div>
                <div style={{ fontSize: 13, opacity: 0.8, marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:600px){section .ts-container>div{grid-template-columns:1fr 1fr!important}}`}</style>
      </section>

      {/* ── Features ── */}
      <section className="ts-section" style={{ background: 'var(--bg)' }}>
        <div className="ts-container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)', marginBottom: 12 }}>Everything in One Place</h2>
            <p style={{ color: 'var(--text2)', maxWidth: 480, margin: '0 auto' }}>Discover our features designed for modern media consumption and community building.</p>
          </div>
          <div className="ts-grid-3">
            {FEATURES.map((f, i) => (
              <div key={f.title} className="ts-card" style={{ padding: '28px 24px', animationDelay: `${i * 0.1}s` }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, marginBottom: 16 }}>{f.icon}</div>
                <h3 style={{ fontSize: '1rem', fontFamily: 'DM Sans, sans-serif', fontWeight: 600, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Latest Posts ── */}
      <section className="ts-section" style={{ background: 'var(--surface)' }}>
        <div className="ts-container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 36, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.5rem,3vw,2rem)', marginBottom: 8 }}>Latest from the Blog</h2>
              <p style={{ color: 'var(--text2)', fontSize: 15 }}>Fresh perspectives, published regularly.</p>
            </div>
            <Link to="/blog" className="ts-btn ts-btn-outline">View All Articles →</Link>
          </div>
          <div className="ts-grid-3">
            {POSTS.map(p => (
              <Link key={p.title} to="/blog" style={{ textDecoration: 'none' }}>
                <div className="ts-card" style={{ overflow: 'hidden' }}>
                  <div style={{ height: 160, background: p.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>{p.emoji}</div>
                  <div style={{ padding: '20px 20px 24px' }}>
                    <span className="ts-badge" style={{ marginBottom: 10, display: 'inline-block' }}>{p.tag}</span>
                    <h3 style={{ fontSize: '1rem', fontFamily: 'DM Sans, sans-serif', fontWeight: 600, marginBottom: 8, lineHeight: 1.4, color: 'var(--text)' }}>{p.title}</h3>
                    <div style={{ display: 'flex', gap: 12, fontSize: 12, color: 'var(--text3)' }}>
                      <span>👤 {p.author}</span>
                      <span>📅 {p.date}</span>
                      <span>⏱ {p.mins} min</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section style={{ background: 'var(--primary)', padding: '64px 0' }}>
        <div className="ts-container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(1.5rem,3vw,2.2rem)', color: '#fff', marginBottom: 16 }}>Join the TolleScope Community</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 32, maxWidth: 480, margin: '0 auto 32px' }}>Thousands of readers already trust us for quality content and genuine conversation.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="ts-btn" style={{ background: '#fff', color: 'var(--primary)', fontWeight: 600, padding: '13px 28px' }}>Get in Touch</Link>
            <Link to="/blog" className="ts-btn" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)', padding: '13px 28px' }}>Read Articles</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}