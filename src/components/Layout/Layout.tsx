import { Outlet } from 'react-router-dom'
import { NavLink } from 'react-router-dom'
import './Layout.css'

const tabs = [
  { path: '/', label: '日历', icon: '📅' },
  { path: '/record', label: '记录', icon: '✏️' },
  { path: '/stats', label: '统计', icon: '📊' },
  { path: '/collection', label: '收藏', icon: '💡' },
  { path: '/settings', label: '设置', icon: '⚙️' },
]

export default function Layout({ children }: { children?: React.ReactNode }) {
  return (
    <div className="layout">
      <main className="layout-main">
        {children ?? <Outlet />}
      </main>
      <nav className="bottom-nav">
        {tabs.map((t) => (
          <NavLink
            key={t.path}
            to={t.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            end={t.path === '/'}
          >
            <span className="nav-icon">{t.icon}</span>
            <span className="nav-label">{t.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
