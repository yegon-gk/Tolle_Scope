const STATS = [
  { label: 'Total Articles', value: '48',  change: '+3 this month',  icon: '✍️' },
  { label: 'Media Files',    value: '214', change: '+12 this week',  icon: '📸' },
  { label: 'Comments',       value: '1.2K',change: '89 pending',     icon: '💬' },
  { label: 'Visitors/Month', value: '12K', change: '+22% vs last',   icon: '👥' },
]

const RECENT = [
  { title: 'The Future of AI in Everyday Life', cat: 'Technology',     status: 'Published', views: '2,341' },
  { title: 'Design Trends That Defined 2025',   cat: 'Culture',        status: 'Published', views: '1,872' },
  { title: 'Green Cities: Building Tomorrow',   cat: 'Sustainability', status: 'Published', views: '1,104' },
  { title: "Nairobi's Startup Scene Is Booming",cat: 'Business',       status: 'Draft',     views: '—' },
  { title: "Kenya's Renewable Energy Revolution",cat:'Technology',     status: 'Review',    views: '—' },
]

const STATUS_COLORS = {
  Published: { bg: '#e1f5ee', color: '#0f6e56' },
  Draft:     { bg: '#faeeda', color: '#854F0B' },
  Review:    { bg: '#f1efe8', color: '#5f5e5a' },
}

export default function Dashboard() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', marginBottom: 4 }}>Dashboard</h1>
          <p style={{ color: 'var(--text2)', fontSize: 14 }}>Welcome back! Here's what's happening on TolleScope.</p>
        </div>
        <button className="ts-btn ts-btn-primary">+ New Article</button>
      </div>

      {/* Stats */}
      <div className="ts-grid-4" style={{ marginBottom: 40 }}>
        {STATS.map(s => (
          <div key={s.label} className="ts-card" style={{ padding: '20px 20px' }}>
            <div style={{ fontSize: 24, marginBottom: 10 }}>{s.icon}</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 700, fontFamily: 'Playfair Display,serif', color: 'var(--text)' }}>{s.value}</div>
            <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>{s.label}</div>
            <div style={{ fontSize: 12, color: 'var(--primary)', marginTop: 4, fontWeight: 500 }}>{s.change}</div>
          </div>
        ))}
      </div>

      {/* Recent articles */}
      <div className="ts-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontFamily: 'DM Sans,sans-serif', fontWeight: 600 }}>Recent Articles</h3>
          <a href="/admin/articles" style={{ fontSize: 13, color: 'var(--primary)' }}>View All →</a>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ background: 'var(--surface2)' }}>
                {['Title','Category','Status','Views','Action'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 20px', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text3)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RECENT.map((r, i) => (
                <tr key={i} style={{ borderTop: '1px solid var(--border)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--surface2)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '13px 20px', fontWeight: 500, maxWidth: 260 }}>{r.title}</td>
                  <td style={{ padding: '13px 20px', color: 'var(--text2)' }}>{r.cat}</td>
                  <td style={{ padding: '13px 20px' }}>
                    <span style={{ ...STATUS_COLORS[r.status], padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{r.status}</span>
                  </td>
                  <td style={{ padding: '13px 20px', color: 'var(--text2)' }}>{r.views}</td>
                  <td style={{ padding: '13px 20px' }}>
                    <button style={{ padding: '4px 14px', borderRadius: 6, border: '1px solid var(--border)', background: 'none', fontSize: 12, cursor: 'pointer', color: 'var(--text2)' }}>Edit</button>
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