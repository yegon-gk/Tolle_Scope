import { useState } from 'react'

const INITIAL = [
  { id: 1, user: 'Wanjiru M.', comment: 'Absolutely stunning! 🌟',        article: 'Maasai Sunrise',    status: 'Approved' },
  { id: 2, user: 'Anonymous',  comment: 'Check out this amazing offer...', article: 'AI Article',         status: 'Spam' },
  { id: 3, user: 'Brian O.',   comment: 'Incredible shots, keep it up!',  article: 'Nairobi Skyline',   status: 'Pending' },
  { id: 4, user: 'Amara K.',   comment: 'Loved this piece, very insightful.', article: 'Design Trends', status: 'Approved' },
  { id: 5, user: 'Guest',      comment: 'Buy cheap followers now!',        article: 'AI Article',         status: 'Spam' },
]

const STATUS_COLORS = {
  Approved: { background: '#e1f5ee', color: '#0f6e56' },
  Pending:  { background: '#faeeda', color: '#854F0B' },
  Spam:     { background: '#fcebeb', color: '#a32d2d' },
}

export default function CommentsAdmin() {
  const [comments, setComments] = useState(INITIAL)
  const [filter, setFilter] = useState('All')

  const update = (id, status) => setComments(prev => prev.map(c => c.id === id ? { ...c, status } : c))
  const remove  = (id) => setComments(prev => prev.filter(c => c.id !== id))

  const filtered = filter === 'All' ? comments : comments.filter(c => c.status === filter)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
        <h1 style={{ fontSize: '1.6rem' }}>Comment Moderation</h1>
        <div style={{ display: 'flex', gap: 8 }}>
          {['All','Approved','Pending','Spam'].map(s => (
            <button key={s} className={`tag-pill ${filter === s ? 'active' : ''}`} onClick={() => setFilter(s)}>{s}</button>
          ))}
        </div>
      </div>

      <div className="ts-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ background: 'var(--surface2)' }}>
                {['User','Comment','Article','Status','Actions'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 18px', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text3)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id} style={{ borderTop: '1px solid var(--border)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--surface2)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '13px 18px', fontWeight: 500 }}>{c.user}</td>
                  <td style={{ padding: '13px 18px', color: 'var(--text2)', maxWidth: 220, fontSize: 13 }}>{c.comment}</td>
                  <td style={{ padding: '13px 18px', color: 'var(--text2)' }}>{c.article}</td>
                  <td style={{ padding: '13px 18px' }}><span style={{ ...STATUS_COLORS[c.status], padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{c.status}</span></td>
                  <td style={{ padding: '13px 18px' }}>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {c.status !== 'Approved' && <button onClick={() => update(c.id,'Approved')} style={{ padding: '4px 10px', borderRadius: 6, border: '1px solid #9FE1CB', background: 'none', fontSize: 12, cursor: 'pointer', color: '#0f6e56' }}>Approve</button>}
                      {c.status !== 'Spam'     && <button onClick={() => update(c.id,'Spam')}     style={{ padding: '4px 10px', borderRadius: 6, border: '1px solid #faeeda', background: 'none', fontSize: 12, cursor: 'pointer', color: '#854F0B' }}>Mark Spam</button>}
                      <button onClick={() => remove(c.id)} style={{ padding: '4px 10px', borderRadius: 6, border: '1px solid #f09595', background: 'none', fontSize: 12, cursor: 'pointer', color: '#a32d2d' }}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text2)' }}>No comments in this category.</div>
          )}
        </div>
      </div>
    </div>
  )
}