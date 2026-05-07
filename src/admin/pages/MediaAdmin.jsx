import { useState } from 'react'

const FILES = [
  { name: '🌅 maasai-sunrise.jpg',       type: 'Photo', date: 'May 2025', status: 'Live' },
  { name: '🏙️ nairobi-skyline.jpg',      type: 'Photo', date: 'Apr 2025', status: 'Live' },
  { name: '🎬 nairobi-documentary.mp4',  type: 'Video', date: 'Mar 2025', status: 'Review' },
  { name: '🌺 aberdare-flora.jpg',       type: 'Photo', date: 'Mar 2025', status: 'Live' },
  { name: '🌿 roots-shortfilm.mp4',      type: 'Video', date: 'Feb 2025', status: 'Live' },
]

const STATUS_COLORS = {
  Live:   { background: '#e1f5ee', color: '#0f6e56' },
  Review: { background: '#faeeda', color: '#854F0B' },
}
const TYPE_COLORS = {
  Photo: { background: '#e6f1fb', color: '#185FA5' },
  Video: { background: '#EEEDFE', color: '#534AB7' },
}

export default function MediaAdmin() {
  const [drag, setDrag] = useState(false)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
        <h1 style={{ fontSize: '1.6rem' }}>Media Management</h1>
        <button className="ts-btn ts-btn-primary">+ Upload Media</button>
      </div>

      {/* Drop zone */}
      <div
        onDragOver={e => { e.preventDefault(); setDrag(true) }}
        onDragLeave={() => setDrag(false)}
        onDrop={e => { e.preventDefault(); setDrag(false) }}
        style={{
          border: `2px dashed ${drag ? 'var(--primary)' : 'var(--border)'}`,
          borderRadius: 'var(--radius)', padding: '40px 20px', textAlign: 'center',
          background: drag ? 'var(--primary-light)' : 'var(--surface2)',
          marginBottom: 28, transition: 'all 0.2s', cursor: 'pointer',
        }}
      >
        <div style={{ fontSize: '2.5rem', marginBottom: 10 }}>📁</div>
        <p style={{ color: 'var(--text2)', fontSize: 15, marginBottom: 8 }}>Drag & drop photos or videos here</p>
        <p style={{ color: 'var(--text3)', fontSize: 13, marginBottom: 16 }}>Supports JPG, PNG, MP4, MOV — max 100MB</p>
        <button className="ts-btn ts-btn-outline">Browse Files</button>
      </div>

      {/* Table */}
      <div className="ts-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <h3 style={{ fontFamily: 'DM Sans,sans-serif', fontWeight: 600 }}>Uploaded Files</h3>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ background: 'var(--surface2)' }}>
                {['File','Type','Uploaded','Status','Actions'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 18px', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text3)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FILES.map((f, i) => (
                <tr key={i} style={{ borderTop: '1px solid var(--border)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--surface2)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '13px 18px', fontWeight: 500 }}>{f.name}</td>
                  <td style={{ padding: '13px 18px' }}><span style={{ ...TYPE_COLORS[f.type], padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{f.type}</span></td>
                  <td style={{ padding: '13px 18px', color: 'var(--text2)' }}>{f.date}</td>
                  <td style={{ padding: '13px 18px' }}><span style={{ ...STATUS_COLORS[f.status], padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{f.status}</span></td>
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