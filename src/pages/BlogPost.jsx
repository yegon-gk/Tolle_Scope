import { useParams, Link } from 'react-router-dom'
import Footer from '../components/Footer'

const POSTS = {
  1: {
    emoji: '🌍', tag: 'Technology', bg: '#e1f5ee',
    title: 'The Future of AI in Everyday Life',
    author: 'Sarah M.', date: 'May 2025', mins: 5,
    content: [
      'Artificial intelligence is no longer a concept confined to science fiction or research labs. It has quietly embedded itself into the routines of billions of people — from the way we search for information online to how our phones predict what we\'re about to type.',
      'In East Africa, AI is increasingly being deployed in agriculture, helping farmers predict rainfall patterns, identify crop diseases, and optimize irrigation. Startups in Nairobi are using machine learning to assess credit risk for small business owners who lack formal financial histories.',
      'The healthcare sector has seen some of the most remarkable applications. AI-powered diagnostic tools are helping doctors in under-resourced clinics identify conditions like tuberculosis, malaria, and diabetic retinopathy from simple smartphone images — conditions that previously required expensive specialist equipment.',
      'But the rapid adoption of AI also raises important questions. Who owns the data that trains these systems? How do we ensure that algorithms built primarily on Western datasets serve African populations equitably? These are not merely technical problems — they are questions of justice and sovereignty.',
      'The next decade will be defined not just by the power of AI, but by who controls it and who benefits from it. Africa has a unique opportunity to shape those answers on its own terms.',
    ],
  },
  2: {
    emoji: '🎨', tag: 'Culture', bg: '#faeeda',
    title: 'Design Trends That Defined 2025',
    author: 'James O.', date: 'Apr 2025', mins: 4,
    content: [
      '2025 has been a year of visual reckoning. After years of flat, minimalist design dominating digital spaces, designers are pushing back with something richer: layered textures, organic shapes, and a renewed love for craft and imperfection.',
      'The "warm minimalism" movement has taken hold — spaces and interfaces that strip away clutter but embrace natural materials, earthy palettes, and human touch. Think linen textures on websites, hand-drawn illustrations replacing stock photography, and typography that feels personal rather than corporate.',
      'African design aesthetics are having a global moment. Kente-inspired patterns, Adinkra symbols, and the bold color combinations long native to African textile traditions are appearing in everything from luxury fashion to digital interfaces.',
      'The tools are changing too. AI-assisted design is not replacing designers but changing how they work — taking care of repetitive tasks and leaving more room for conceptual thinking and creative risk-taking.',
    ],
  },
}

export default function BlogPost() {
  const { id } = useParams()
  const post = POSTS[id]

  if (!post) return (
    <div style={{ textAlign: 'center', padding: '80px 20px' }}>
      <div style={{ fontSize: '3rem', marginBottom: 16 }}>😕</div>
      <h2 style={{ marginBottom: 12 }}>Article not found</h2>
      <Link to="/blog" className="ts-btn ts-btn-primary">← Back to Blog</Link>
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* Banner */}
      <div style={{ height: 240, background: post.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem', borderBottom: '1px solid var(--border)' }}>
        {post.emoji}
      </div>

      {/* Article */}
      <article style={{ flex: 1 }}>
        <div className="ts-container" style={{ maxWidth: 760, padding: '48px 24px' }}>
          <Link to="/blog" style={{ fontSize: 13, color: 'var(--primary)', display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 24 }}>← Back to Blog</Link>
          <span className="ts-badge" style={{ marginBottom: 16, display: 'inline-block' }}>{post.tag}</span>
          <h1 style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)', marginBottom: 16, lineHeight: 1.2 }}>{post.title}</h1>
          <div style={{ display: 'flex', gap: 20, fontSize: 13, color: 'var(--text3)', marginBottom: 40, paddingBottom: 32, borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
            <span>👤 {post.author}</span>
            <span>📅 {post.date}</span>
            <span>⏱ {post.mins} min read</span>
          </div>

          {/* Body */}
          {post.content.map((para, i) => (
            <p key={i} style={{ fontSize: '1.05rem', color: 'var(--text2)', lineHeight: 1.9, marginBottom: 24 }}>{para}</p>
          ))}

          {/* Share */}
          <div style={{ marginTop: 48, paddingTop: 32, borderTop: '1px solid var(--border)' }}>
            <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Share this article</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {['Share on X','Share on LinkedIn','Copy Link'].map(s => (
                <button key={s} className="ts-btn ts-btn-outline" style={{ fontSize: 13, padding: '8px 16px' }}>{s}</button>
              ))}
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  )
}