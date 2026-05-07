import { useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

const TAGS = ['All', 'Technology', 'Culture', 'Sustainability', 'Business', 'Science']

const POSTS = [
  { id: 1, emoji: '🌍', tag: 'Technology',     title: 'The Future of AI in Everyday Life',          excerpt: 'How artificial intelligence is reshaping the way we work, create, and connect with the world around us.',       author: 'Sarah M.',  date: 'May 2025', mins: 5, bg: '#e1f5ee' },
  { id: 2, emoji: '🎨', tag: 'Culture',        title: 'Design Trends That Defined 2025',            excerpt: 'A visual journey through the aesthetics, movements, and creators that captured hearts this year.',              author: 'James O.',  date: 'Apr 2025', mins: 4, bg: '#faeeda' },
  { id: 3, emoji: '🌿', tag: 'Sustainability', title: 'Green Cities: Building Tomorrow Today',       excerpt: 'Urban planners across Africa are reimagining cities for a more sustainable and resilient future.',              author: 'Amara K.',  date: 'Mar 2025', mins: 6, bg: '#fcebeb' },
  { id: 4, emoji: '💼', tag: 'Business',       title: "Nairobi's Startup Scene Is Booming",         excerpt: "East Africa's tech capital is minting unicorns faster than ever. Here's what's fueling the fire.",             author: 'David M.',  date: 'Mar 2025', mins: 7, bg: '#e6f1fb' },
  { id: 5, emoji: '🎶', tag: 'Culture',        title: 'Afrobeats Goes Global — Again',              excerpt: 'The genre that redefined African music is now reshaping the global pop landscape for good.',                    author: 'Sarah M.',  date: 'Feb 2025', mins: 5, bg: '#fbeaf0' },
  { id: 6, emoji: '🔬', tag: 'Technology',     title: "Kenya's Renewable Energy Revolution",        excerpt: 'From geothermal to solar microgrids, Kenya leads Africa in clean energy innovation.',                          author: 'Amara K.',  date: 'Jan 2025', mins: 8, bg: '#eaf3de' },
  { id: 7, emoji: '🦁', tag: 'Science',        title: 'Wildlife Conservation: A Decade of Progress',excerpt: 'How Kenya reversed poaching trends and became a model for conservation worldwide.',                            author: 'James O.',  date: 'Jan 2025', mins: 6, bg: '#EEEDFE' },
  { id: 8, emoji: '🌐', tag: 'Technology',     title: 'The Rise of African Tech Hubs',              excerpt: 'Lagos, Nairobi, and Kigali are competing to become Africa\'s premier technology destination.',                 author: 'David M.',  date: 'Dec 2024', mins: 9, bg: '#e1f5ee' },
  { id: 9, emoji: '🏙️', tag: 'Business',      title: 'Real Estate Boom Across East Africa',        excerpt: 'Property markets in Kampala, Dar es Salaam and Nairobi are seeing unprecedented growth.',                     author: 'Sarah M.',  date: 'Dec 2024', mins: 5, bg: '#faeeda' },
]

export default function Blog() {
  const [activeTag, setActiveTag] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = POSTS.filter(p => {
    const matchTag = activeTag === 'All' || p.tag === activeTag
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase())
    return matchTag && matchSearch
  })

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* Header */}
      <section style={{ background: 'linear-gradient(135deg, var(--primary-light), var(--bg))', padding: '64px 0 48px', borderBottom: '1px solid var(--border)' }}>
        <div className="ts-container">
          <span className="ts-badge" style={{ marginBottom: 12, display: 'inline-block' }}>📝 Our Blog</span>
          <h1 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', marginBottom: 12 }}>Articles & Stories</h1>
          <p style={{ color: 'var(--text2)', maxWidth: 500, marginBottom: 28 }}>In-depth reporting, analysis, and creative writing from our team of journalists and contributors.</p>
          <input
            className="ts-input"
            placeholder="🔍  Search articles..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ maxWidth: 420 }}
          />
        </div>
      </section>

      {/* Content */}
      <section className="ts-section" style={{ flex: 1 }}>
        <div className="ts-container">
          {/* Tag filters */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 36 }}>
            {TAGS.map(t => (
              <button key={t} className={`tag-pill ${activeTag === t ? 'active' : ''}`}
                onClick={() => setActiveTag(t)}>{t}</button>
            ))}
          </div>

          {/* Results count */}
          <p style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 24 }}>
            {filtered.length} article{filtered.length !== 1 ? 's' : ''} found
          </p>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="ts-grid-3">
              {filtered.map(p => (
                <Link key={p.id} to={`/blog/${p.id}`} style={{ textDecoration: 'none' }}>
                  <div className="ts-card" style={{ overflow: 'hidden', height: '100%' }}>
                    <div style={{ height: 160, background: p.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>{p.emoji}</div>
                    <div style={{ padding: '20px 20px 24px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <span className="ts-badge">{p.tag}</span>
                      <h3 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '1rem', fontWeight: 600, lineHeight: 1.4, color: 'var(--text)' }}>{p.title}</h3>
                      <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>{p.excerpt}</p>
                      <div style={{ display: 'flex', gap: 12, fontSize: 12, color: 'var(--text3)', marginTop: 4 }}>
                        <span>👤 {p.author}</span>
                        <span>📅 {p.date}</span>
                        <span>⏱ {p.mins} min</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text2)' }}>
              <div style={{ fontSize: '3rem', marginBottom: 16 }}>🔍</div>
              <h3 style={{ fontFamily: 'DM Sans, sans-serif', marginBottom: 8 }}>No articles found</h3>
              <p>Try a different search term or category.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}