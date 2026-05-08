import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  LayoutDashboard, FolderKanban, FileText, Zap, Briefcase,
  Award, Activity, GraduationCap, Calendar, Rocket, UserCircle,
  Trophy, LogOut, Menu, X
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
    <div className="flex min-h-screen bg-[var(--bg-primary)]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[var(--bg-secondary)] border-r border-[var(--border-color)] flex flex-col transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-5 border-b border-[var(--border-color)]">
          <h1 className="text-xl font-bold text-[var(--accent)]">⚡ Admin CMS</h1>
          <p className="text-xs text-[var(--text-secondary)] mt-1">{admin?.email}</p>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map(({ path, label, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150
                ${isActive
                  ? 'bg-[var(--accent)] text-white shadow-lg shadow-purple-500/25'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)]'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-[var(--border-color)]">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--danger)] hover:bg-[var(--danger)]/10 transition-colors"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-14 border-b border-[var(--border-color)] bg-[var(--bg-secondary)] flex items-center px-4 lg:px-6 sticky top-0 z-30">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
            <Menu size={20} />
          </button>
          <div className="ml-auto flex items-center gap-3">
            <a href="http://localhost:5173" target="_blank" rel="noreferrer" className="text-xs text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">
              View Portfolio →
            </a>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 lg:p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
