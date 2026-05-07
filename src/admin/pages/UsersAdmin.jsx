const USERS = [
  { initials: 'TM', name: 'Tollet Mwangi',   email: 'tollet@tollescope.com', role: 'Admin',  joined: 'Jan 2024', status: 'Active',   color: '#1D9E75' },
  { initials: 'SO', name: 'Sarah Otieno',    email: 'sarah@tollescope.com',  role: 'Editor', joined: 'Feb 2024', status: 'Active',   color: '#185FA5' },
  { initials: 'JK', name: 'James Kamau',     email: 'james@tollescope.com',  role: 'Author', joined: 'Mar 2024', status: 'Active',   color: '#BA7517' },
  { initials: 'AN', name: 'Amara Njeri',     email: 'amara@tollescope.com',  role: 'Author', joined: 'Apr 2024', status: 'Active',   color: '#993556' },
  { initials: 'DM', name: 'David Mutua',     email: 'david@tollescope.com',  role: 'Editor', joined: 'May 2024', status: 'Inactive', color: '#534AB7' },
]

const ROLE_COLORS  = { Admin: { background:'#e1f5ee',color:'#0f6e56' }, Editor:{ background:'#e6f1fb',color:'#185FA5' }, Author:{ background:'#faeeda',color:'#854F0B' } }
const STATUS_COLORS = { Active:{ background:'#e1f5ee',color:'#0f6e56' }, Inactive:{ background:'#f1efe8',color:'#5f5e5a' } }

export default function UsersAdmin() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
        <h1 style={{ fontSize: '1.6rem' }}>User Management</h1>
        <button className="ts-btn ts-btn-primary">+ Invite User</button>
      </div>

      <div className="ts-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ background: 'var(--surface2)' }}>
                {['User','Email','Role','Joined','Status','Actions'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 18px', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text3)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {USERS.map((u, i) => (
                <tr key={i} style={{ borderTop: '1px solid var(--border)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--surface2)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '13px 18px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 34, height: 34, borderRadius: '50%', background: u.color, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{u.initials}</div>
                      <span style={{ fontWeight: 500 }}>{u.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '13px 18px', color: 'var(--text2)', fontSize: 13 }}>{u.email}</td>
                  <td style={{ padding: '13px 18px' }}><span style={{ ...ROLE_COLORS[u.role], padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{u.role}</span></td>
                  <td style={{ padding: '13px 18px', color: 'var(--text2)' }}>{u.joined}</td>
                  <td style={{ padding: '13px 18px' }}><span style={{ ...STATUS_COLORS[u.status], padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{u.status}</span></td>
                  <td style={{ padding: '13px 18px' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button style={{ padding: '4px 12px', borderRadius: 6, border: '1px solid var(--border)', background: 'none', fontSize: 12, cursor: 'pointer', color: 'var(--text2)' }}>Edit</button>
                      <button style={{ padding: '4px 12px', borderRadius: 6, border: '1px solid #f09595', background: 'none', fontSize: 12, cursor: 'pointer', color: '#a32d2d' }}>Remove</button>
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