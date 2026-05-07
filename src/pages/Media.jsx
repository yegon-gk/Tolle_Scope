import { useState } from 'react'
import Footer from '../components/Footer'

const MEDIA = [
  { id: 1, type: 'photo', emoji: '🌅', caption: 'Sunrise over the Maasai Mara', bg: 'linear-gradient(135deg,#e1f5ee,#9FE1CB)', likes: 142, comments: 23 },
  { id: 2, type: 'photo', emoji: '🏙️', caption: 'Nairobi skyline at dusk',      bg: 'linear-gradient(135deg,#faeeda,#FAC775)', likes: 287, comments: 41 },
  { id: 3, type: 'video', emoji: '🎬', caption: 'Documentary: Nairobi\'s Next Generation', bg: 'linear-gradient(135deg,#e6f1fb,#B5D4F4)', likes: 512, comments: 76 },
  { id: 4, type: 'photo', emoji: '🌺', caption: 'Wild flora of the Aberdare Range', bg: 'linear-gradient(135deg,#fbeaf0,#F4C0D1)', likes: 98,  comments: 12 },
  { id: 5, type: 'video', emoji: '🌿', caption: 'Short Film: Roots — ancestral landscapes', bg: 'linear-gradient(135deg,#eaf3de,#C0DD97)', likes: 341, comments: 58 },
  { id: 6, type: 'photo', emoji: '🦁', caption: 'Wildlife portrait series — The Big Five', bg: 'linear-gradient(135deg,#EEEDFE,#CECBF6)', likes: 673, comments: 89 },
  { id: 7, type: 'photo', emoji: '🌊', caption: 'Indian Ocean coast at Malindi',  bg: 'linear-gradient(135deg,#e6f1fb,#85B7EB)', likes: 224, comments: 34 },
  { id: 8, type: 'video', emoji: '🏃', caption: 'Feature: Kenyan runners at dawn',  bg: 'linear-gradient(135deg,#faeeda,#EF9F27)', likes: 445, comments: 67 },
  { id: 9, type: 'photo', emoji: '🌄', caption: 'Mt Kenya peak through the clouds',  bg: 'linear-gradient(135deg,#fcebeb,#F09595)', likes: 389, comments: 52 },
]

export default function Media() {
  const [filter, setFilter] = useState('all')
  const [likes, setLikes] = useState({})
  const [commentOpen, setCommentOpen] = useState(null)
  const [comments, setComments] = useState({})
  const [commentInput, setCommentInput] = useState('')
  const [copied, setCopied] = useState(null)

  const filtered = filter === 'all' ? MEDIA : MEDIA.filter(m => m.type === filter)

  const toggleLike = (id) => setLikes(prev => ({ ...prev, [id]: !prev[id] }))

  const addComment = (id) => {
    if (!commentInput.trim()) return
    setComments(prev => ({ ...prev, [id]: [...(prev[id] || []), commentInput.trim()] }))
    setCommentInput('')
  }

  const share = (id) => {
    const url = `https://tollescope.com/media/${id}`
    navigator.clipboard?.writeText(url)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* Header */}
      <section style={{ background: 'linear-gradient(135deg, var(--primary-light), var(--bg))', padding: '64px 0 48px', borderBottom: '1px solid var(--border)' }}>
        <div className="ts-container">
          <span className="ts-badge" style={{ marginBottom: 12, display: 'inline-block' }}>📸 Gallery</span>
          <h1 style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', marginBottom: 12 }}>Media Gallery</h1>
          <p style={{ color: 'var(--text2)', maxWidth: 500 }}>Photos and videos from across Africa — like, comment, and share the moments you love.</p>
        </div>
      </section>

      <section className="ts-section" style={{ flex: 1 }}>
        <div className="ts-container">

          {/* Filter tabs */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 36 }}>
            {[['all','All Media'],['photo','📸 Photos'],['video','🎬 Videos']].map(([val, label]) => (
              <button key={val} className={`tag-pill ${filter === val ? 'active' : ''}`}
                onClick={() => setFilter(val)}>{label}</button>
            ))}
          </div>

          {/* Grid */}
          <div className="ts-grid-3">
            {filtered.map(item => {
              const liked = likes[item.id]
              const itemComments = comments[item.id] || []
              const likeCount = item.likes + (liked ? 1 : 0)
              const commentCount = item.comments + itemComments.length

              return (
                <div key={item.id} className="ts-card" style={{ overflow: 'hidden' }}>

                  {/* Thumbnail */}
                  <div style={{ height: 200, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3.5rem', position: 'relative', cursor: 'pointer' }}>
                    {item.emoji}
                    {item.type === 'video' && (
                      <div style={{
                        position: 'absolute', width: 52, height: 52, borderRadius: '50%',
                        background: 'rgba(29,158,117,0.9)', display: 'flex', alignItems: 'center',
                        justifyContent: 'center', color: '#fff', fontSize: '1.2rem',
                      }}>▶</div>
                    )}
                    <div style={{
                      position: 'absolute', top: 10, right: 10,
                      background: 'rgba(0,0,0,0.5)', color: '#fff', borderRadius: 20,
                      padding: '3px 10px', fontSize: 11, fontWeight: 600,
                    }}>{item.type === 'video' ? '🎬 Video' : '📸 Photo'}</div>
                  </div>

                  {/* Caption */}
                  <div style={{ padding: '12px 16px 4px', fontSize: 13, color: 'var(--text2)', lineHeight: 1.5 }}>{item.caption}</div>

                  {/* Actions */}
                  <div style={{ padding: '8px 12px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <button onClick={() => toggleLike(item.id)} style={{
                      display: 'flex', alignItems: 'center', gap: 5, padding: '6px 12px',
                      borderRadius: 8, border: '1px solid var(--border)', fontSize: 13, cursor: 'pointer',
                      background: liked ? 'var(--primary-light)' : 'var(--surface2)',
                      color: liked ? 'var(--primary-dark)' : 'var(--text2)',
                      transition: 'all 0.15s',
                    }}>
                      {liked ? '❤️' : '🤍'} {likeCount}
                    </button>

                    <button onClick={() => setCommentOpen(commentOpen === item.id ? null : item.id)} style={{
                      display: 'flex', alignItems: 'center', gap: 5, padding: '6px 12px',
                      borderRadius: 8, border: '1px solid var(--border)', fontSize: 13, cursor: 'pointer',
                      background: commentOpen === item.id ? 'var(--primary-light)' : 'var(--surface2)',
                      color: 'var(--text2)', transition: 'all 0.15s',
                    }}>
                      💬 {commentCount}
                    </button>

                    <button onClick={() => share(item.id)} style={{
                      marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 5,
                      padding: '6px 12px', borderRadius: 8, border: '1px solid var(--border)',
                      fontSize: 13, cursor: 'pointer',
                      background: copied === item.id ? 'var(--primary-light)' : 'var(--surface2)',
                      color: copied === item.id ? 'var(--primary-dark)' : 'var(--text2)',
                      transition: 'all 0.15s',
                    }}>
                      {copied === item.id ? '✅ Copied!' : '🔗 Share'}
                    </button>
                  </div>

                  {/* Comments panel */}
                  {commentOpen === item.id && (
                    <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', background: 'var(--surface2)', animation: 'fadeIn 0.2s ease' }}>
                      {/* Default comments */}
                      <div style={{ maxHeight: 150, overflowY: 'auto', marginBottom: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <div style={{ background: 'var(--surface)', borderRadius: 8, padding: '8px 12px', fontSize: 13 }}>
                          <strong>Wanjiru M.</strong> <span style={{ color: 'var(--text2)' }}>— Absolutely stunning! 🌟</span>
                        </div>
                        {itemComments.map((c, i) => (
                          <div key={i} style={{ background: 'var(--surface)', borderRadius: 8, padding: '8px 12px', fontSize: 13 }}>
                            <strong>You</strong> <span style={{ color: 'var(--text2)' }}>— {c}</span>
                          </div>
                        ))}
                      </div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <input
                          className="ts-input"
                          placeholder="Write a comment..."
                          value={commentInput}
                          onChange={e => setCommentInput(e.target.value)}
                          onKeyDown={e => e.key === 'Enter' && addComment(item.id)}
                          style={{ flex: 1, padding: '8px 12px', fontSize: 13 }}
                        />
                        <button onClick={() => addComment(item.id)} className="ts-btn ts-btn-primary" style={{ padding: '8px 14px', fontSize: 13 }}>Post</button>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}