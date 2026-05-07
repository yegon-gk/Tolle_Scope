import { Link, useLocation } from 'react-router-dom'

const ITEMS = [
  { icon: '📊', label: 'Overview',   path: '/admin' },
  { icon: '✍️', label: 'Articles',   path: '/admin/articles' },
  { icon: '📸', label: 'Media',      path: '/admin/media' },
  { icon: '💬', label: 'Comments',   path: '/admin/comments' },
  { icon: '👥', label: 'Users',      path: '/admin/users' },
  { icon: '⚙️', label: 'Settings',  path: '/admin/settings' },
]

export default function AdminSidebar() {
  const location = useLocation()
  const active = (path) => path === '/admin' ? location.pathname === '/admin' : location.pathname.startsWith(path)

  return (
    <aside style={{
      width: 220, background: 'var(--surface)', borderRight: '1px solid var(--border)',
      padding: '24px 12px', display: 'flex', flexDirection: 'column', minHeight: 'calc(100vh - 64px)',
      position: 'sticky', top: 64,
    }}>
      <div style={{ marginBottom: 8 }}>
        <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--text3)', padding: '0 8px', marginBottom: 8 }}>Menu</p>
        {ITEMS.slice(0,5).map(item => (
          <Link key={item.path} to={item.path} style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
            borderRadius: 8, marginBottom: 2, textDecoration: 'none', fontSize: 14,
            fontWeight: active(item.path) ? 600 : 400,
            color: active(item.path) ? '#fff' : 'var(--text2)',
            background: active(item.path) ? 'var(--primary)' : 'transparent',
            transition: 'all 0.15s',
          }}>
            <span>{item.icon}</span>{item.label}
          </Link>
        ))}
      </div>
      <div style={{ marginTop: 'auto' }}>
        <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--text3)', padding: '0 8px', marginBottom: 8 }}>System</p>
        <Link to="/admin/settings" style={{
          display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
          borderRadius: 8, textDecoration: 'none', fontSize: 14,
          fontWeight: active('/admin/settings') ? 600 : 400,
          color: active('/admin/settings') ? '#fff' : 'var(--text2)',
          background: active('/admin/settings') ? 'var(--primary)' : 'transparent',
        }}>⚙️ Settings</Link>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 8, textDecoration: 'none', fontSize: 14, color: 'var(--text2)', marginTop: 2 }}>🔭 View Site</Link>
      </div>
    </aside>
  )
}