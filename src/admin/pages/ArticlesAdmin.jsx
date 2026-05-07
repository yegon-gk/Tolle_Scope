import { useState } from 'react'

const INITIAL = [
  { id: 1, title: 'The Future of AI in Everyday Life', cat: 'Technology',     status: 'Published', views: '2,341', date: 'May 2025' },
  { id: 2, title: 'Design Trends That Defined 2025',   cat: 'Culture',        status: 'Published', views: '1,872', date: 'Apr 2025' },
  { id: 3, title: 'Green Cities: Building Tomorrow',   cat: 'Sustainability', status: 'Draft',     views: '—',     date: 'Mar 2025' },
]

const STATUS_COLORS = {
  Published: { background: '#e1f5ee', color: '#0f6e56' },
  Draft:     { background: '#faeeda', color: '#854F0B' },
  Review:    { background: '#f1efe8', color: '#5f5e5a' },
}

export default function ArticlesAdmin() {
  const [articles] = useState(INITIAL)
  const [form, setForm] = useState({ title: '', category: 'Technology', status: 'Draft', content: '' })
  const [editing, setEditing] = useState(false)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
        <h1 style={{ fontSize: '1.6rem' }}>Articles</h1>
        <button className="ts-btn ts-btn-primary" onClick={() => setEditing(!editing)}>
          {editing ? '✕ Cancel' : '+ New Article'}
        </button>
      </div>

      {/* Editor */}
      {editing && (
        <div className="ts-card" style={{ padding: '28px 24px', marginBottom: 32, animation: 'fadeUp 0.3s ease' }}>
          <h3 style={{ fontFamily: 'DM Sans,sans-serif', fontWeight: 600, marginBottom: 20 }}>Create / Edit Article</h3>
          <div style={{ marginBottom: 14 }}>
            <label className="ts-label">Title</label>
            <input className="ts-input" placeholder="Article title..." value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
            <div>
              <label className="ts-label">Category</label>
              <select className="ts-input" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                {['Technology','Culture','Sustainability','Business','Science'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="ts-label">Status</label>
              <select className="ts-input" value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))}>
                {['Draft','Review','Published'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div style={{ marginBottom: 20 }}>
            <label className="ts-label">Content</label>
            <textarea className="ts-input" style={{ minHeight: 200 }} placeholder="Write article content here..." value={form.content} onChange={e => setForm(p => ({ ...p, content: e.target.value }))} />
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="ts-btn ts-btn-primary">Save Draft</button>
            <button className="ts-btn ts-btn-outline">Publish →</button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="ts-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ background: 'var(--surface2)' }}>
                {['Title','Category','Date','Status','Views','Actions'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 18px', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text3)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {articles.map(a => (
                <tr key={a.id} style={{ borderTop: '1px solid var(--border)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--surface2)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '13px 18px', fontWeight: 500 }}>{a.title}</td>
                  <td style={{ padding: '13px 18px', color: 'var(--text2)' }}>{a.cat}</td>
                  <td style={{ padding: '13px 18px', color: 'var(--text2)' }}>{a.date}</td>
                  <td style={{ padding: '13px 18px' }}><span style={{ ...STATUS_COLORS[a.status], padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{a.status}</span></td>
                  <td style={{ padding: '13px 18px', color: 'var(--text2)' }}>{a.views}</td>
                  <td style={{ padding: '13px 18px' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button style={{ padding: '4px 12px', borderRadius: 6, border: '1px solid var(--border)', background: 'none', fontSize: 12, cursor: 'pointer', color: 'var(--text2)' }}>Edit</button>
                      <button style={{ padding: '4px 12px', borderRadius: 6, border: '1px solid #f09595', background: 'none', fontSize: 12, cursor: 'pointer', color: '#a32d2d' }}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}