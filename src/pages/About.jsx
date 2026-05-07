import Footer from '../components/Footer'
import { Link } from 'react-router-dom'

const TEAM = [
  { initials: 'TM', name: 'Tollet Mwangi',  role: 'Founder & Editor-in-Chief', color: '#1D9E75' },
  { initials: 'SO', name: 'Sarah Otieno',   role: 'Senior Journalist',          color: '#185FA5' },
  { initials: 'JK', name: 'James Kamau',    role: 'Lead Photographer',          color: '#BA7517' },
  { initials: 'AN', name: 'Amara Njeri',    role: 'Video Producer',             color: '#993556' },
  { initials: 'DM', name: 'David Mutua',    role: 'Tech & Innovation',          color: '#534AB7' },
  { initials: 'WO', name: 'Wanjiru Ochieng',role: 'Community Manager',          color: '#D85A30' },
]

const VALUES = [
  { icon: '🎯', title: 'Truth-First Journalism', desc: 'Every article is rigorously fact-checked and clearly sourced before it ever reaches our readers.' },
  { icon: '🌍', title: 'Africa-Centered Lens',   desc: 'We lead with African perspectives in a global conversation, amplifying voices that matter.' },
  { icon: '🤝', title: 'Community-Driven',        desc: 'Our readers shape our content through direct feedback, comments, and engagement.' },
  { icon: '🔓', title: 'Open Access',             desc: 'Quality content should be free and accessible to everyone, everywhere, always.' },
]

const MILESTONES = [
  { year: '2022', event: 'TolleScope founded in Nairobi' },
  { year: '2023', event: 'Reached 5,000 monthly readers' },
  { year: '2024', event: 'Launched video & media section' },
  { year: '2025', event: '12,000+ readers across 40 countries' },
]

export default function About() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, var(--primary-light), var(--bg))', padding: '80px 0 60px', borderBottom: '1px solid var(--border)' }}>
        <div className="ts-container">
          <span className="ts-badge" style={{ marginBottom: 16, display: 'inline-block' }}>Our Story</span>
          <h1 style={{ fontSize: 'clamp(2rem,4vw,3rem)', maxWidth: 600, marginBottom: 20 }}>About TolleScope</h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text2)', maxWidth: 620, lineHeight: 1.8 }}>
            We believe storytelling has the power to connect, inspire, and transform. From our base in Nairobi, we cover stories that matter — local and global, personal and political, creative and analytical.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="ts-section">
        <div className="ts-container">
          <div className="ts-grid-2" style={{ alignItems: 'center', gap: 60 }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.5rem,3vw,2rem)', marginBottom: 16 }}>Our Mission</h2>
              <p style={{ color: 'var(--text2)', lineHeight: 1.9, marginBottom: 16 }}>
                TolleScope was founded with a singular vision: to create a space where quality content meets vibrant community. We believe that great journalism doesn't just inform — it transforms perspectives and brings people together.
              </p>
              <p style={{ color: 'var(--text2)', lineHeight: 1.9, marginBottom: 24 }}>
                Our team of journalists, photographers, and creators bring each story to life with depth, authenticity, and a distinctly African perspective that the world needs to hear.
              </p>
              <Link to="/contact" className="ts-btn ts-btn-primary">Work With Us →</Link>
            </div>
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {VALUES.map(v => (
                  <div key={v.title} className="ts-card" style={{ padding: '20px 18px' }}>
                    <div style={{ fontSize: 24, marginBottom: 10 }}>{v.icon}</div>
                    <h4 style={{ fontSize: 14, fontWeight: 600, fontFamily: 'DM Sans, sans-serif', marginBottom: 6 }}>{v.title}</h4>
                    <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>{v.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="ts-section" style={{ background: 'var(--surface)' }}>
        <div className="ts-container">
          <h2 style={{ textAlign: 'center', fontSize: 'clamp(1.5rem,3vw,2rem)', marginBottom: 48 }}>Our Journey</h2>
          <div style={{ maxWidth: 600, margin: '0 auto', position: 'relative' }}>
            <div style={{ position: 'absolute', left: 20, top: 0, bottom: 0, width: 2, background: 'var(--primary-light)' }} />
            {MILESTONES.map((m, i) => (
              <div key={m.year} style={{ display: 'flex', gap: 24, marginBottom: 32, position: 'relative', animationDelay: `${i*0.15}s` }}>
                <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0, zIndex: 1 }}>{m.year.slice(2)}</div>
                <div className="ts-card" style={{ flex: 1, padding: '14px 18px' }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--primary)', marginBottom: 4 }}>{m.year}</div>
                  <div style={{ fontSize: 14, color: 'var(--text2)' }}>{m.event}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="ts-section">
        <div className="ts-container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: 'clamp(1.5rem,3vw,2rem)', marginBottom: 12 }}>Meet the Team</h2>
            <p style={{ color: 'var(--text2)' }}>The passionate people behind every story.</p>
          </div>
          <div className="ts-grid-3">
            {TEAM.map(t => (
              <div key={t.name} className="ts-card" style={{ padding: '28px 24px', textAlign: 'center' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: t.color, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 700, margin: '0 auto 14px' }}>{t.initials}</div>
                <h4 style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: '1rem', marginBottom: 4 }}>{t.name}</h4>
                <p style={{ fontSize: 13, color: 'var(--text2)' }}>{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}