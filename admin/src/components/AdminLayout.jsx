import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  LayoutDashboard, FolderKanban, FileText, Zap, Briefcase,
  Award, Activity, GraduationCap, Calendar, Rocket, UserCircle,
  Trophy, LogOut, Menu, ExternalLink, X
} from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/projects', label: 'Projects', icon: FolderKanban },
  { path: '/blogs', label: 'Blog', icon: FileText },
  { path: '/skills', label: 'Skills', icon: Zap },
  { path: '/experience', label: 'Experience', icon: Briefcase },
  { path: '/certifications', label: 'Certifications', icon: Award },
  { path: '/activities', label: 'Activities', icon: Activity },
  { path: '/achievements', label: 'Achievements', icon: Trophy },
  { path: '/education', label: 'Education', icon: GraduationCap },
  { path: '/events', label: 'Events', icon: Calendar },
  { path: '/currently-building', label: 'Building', icon: Rocket },
  { path: '/about', label: 'About', icon: UserCircle },
]

export default function AdminLayout() {
  const { logout, admin } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="flex min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-[260px] flex flex-col transition-transform duration-300 ease-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        style={{ background: 'var(--bg-secondary)', borderRight: '1px solid var(--border-color)' }}>
        
        {/* Brand */}
        <div className="p-5 flex items-center justify-between" style={{ borderBottom: '1px solid var(--border-color)' }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm font-bold" style={{ background: 'var(--gradient-accent)', boxShadow: '0 4px 12px rgba(124,58,237,0.25)' }}>
              VD
            </div>
            <div>
              <h1 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>Admin CMS</h1>
              <p className="text-[10px] truncate max-w-[140px]" style={{ color: 'var(--text-muted)' }}>{admin?.email}</p>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 rounded-lg" style={{ color: 'var(--text-muted)' }}>
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-0.5">
          {navItems.map(({ path, label, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-200
                ${isActive
                  ? 'text-white'
                  : 'hover:bg-white/[0.03]'
                }`
              }
              style={({ isActive }) => ({
                color: isActive ? '#fff' : 'var(--text-secondary)',
                background: isActive ? 'var(--accent-subtle)' : undefined,
                borderLeft: isActive ? '2px solid var(--accent)' : '2px solid transparent',
              })}
            >
              <Icon size={17} style={{ opacity: 0.85 }} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-3" style={{ borderTop: '1px solid var(--border-color)' }}>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-200 hover:bg-red-500/5 cursor-pointer"
            style={{ color: 'var(--danger)' }}
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-[56px] flex items-center px-4 lg:px-6 sticky top-0 z-30"
          style={{ background: 'rgba(6, 9, 15, 0.8)', backdropFilter: 'blur(16px)', borderBottom: '1px solid var(--border-color)' }}>
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg mr-2 cursor-pointer" style={{ color: 'var(--text-secondary)' }}>
            <Menu size={20} />
          </button>
          <div className="ml-auto flex items-center gap-4">
            <a href="http://localhost:5173" target="_blank" rel="noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium transition-colors hover:text-white"
              style={{ color: 'var(--text-secondary)' }}>
              <ExternalLink size={13} />
              View Portfolio
            </a>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 lg:p-7 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
