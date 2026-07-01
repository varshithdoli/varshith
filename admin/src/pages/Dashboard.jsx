import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { projectsAPI, blogsAPI, skillsAPI, experienceAPI, certificationsAPI, activitiesAPI, achievementsAPI, educationAPI, eventsAPI, currentlyBuildingAPI } from '../api/client'
import { FolderKanban, FileText, Zap, Briefcase, Award, Activity, Trophy, GraduationCap, Calendar, Rocket } from 'lucide-react'

const modules = [
  { key: 'projects', label: 'Projects', icon: FolderKanban, api: projectsAPI, color: '#7c3aed', path: '/projects' },
  { key: 'blogs', label: 'Blogs', icon: FileText, api: blogsAPI, color: '#3b82f6', path: '/blogs' },
  { key: 'skills', label: 'Skills', icon: Zap, api: skillsAPI, color: '#f59e0b', path: '/skills' },
  { key: 'experience', label: 'Experience', icon: Briefcase, api: experienceAPI, color: '#22c55e', path: '/experience' },
  { key: 'certifications', label: 'Certifications', icon: Award, api: certificationsAPI, color: '#ec4899', path: '/certifications' },
  { key: 'activities', label: 'Activities', icon: Activity, api: activitiesAPI, color: '#06b6d4', path: '/activities' },
  { key: 'achievements', label: 'Achievements', icon: Trophy, api: achievementsAPI, color: '#eab308', path: '/achievements' },
  { key: 'education', label: 'Education', icon: GraduationCap, api: educationAPI, color: '#8b5cf6', path: '/education' },
  { key: 'events', label: 'Events', icon: Calendar, api: eventsAPI, color: '#f97316', path: '/events' },
  { key: 'building', label: 'Building', icon: Rocket, api: currentlyBuildingAPI, color: '#14b8a6', path: '/currently-building' },
]

export default function Dashboard() {
  const [counts, setCounts] = useState({})
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchCounts = async () => {
      const results = {}
      await Promise.allSettled(
        modules.map(async m => {
          try {
            const { data } = await m.api.getAll()
            results[m.key] = data.count ?? data.data?.length ?? 0
          } catch { results[m.key] = 0 }
        })
      )
      setCounts(results)
      setLoading(false)
    }
    fetchCounts()
  }, [])

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Overview of your portfolio content</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {modules.map(m => (
          <button key={m.key} onClick={() => navigate(m.path)}
            className="glass-card p-4 text-left group cursor-pointer hover:border-white/10 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 rounded-xl" style={{ background: m.color + '12' }}>
                <m.icon size={18} style={{ color: m.color }} />
              </div>
              {loading ? (
                <div className="w-8 h-8 rounded-lg animate-pulse" style={{ background: 'var(--bg-tertiary)' }} />
              ) : (
                <span className="text-2xl font-bold tracking-tight">{counts[m.key] ?? 0}</span>
              )}
            </div>
            <p className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>{m.label}</p>
          </button>
        ))}
      </div>

      <div className="glass-card mt-8 p-6">
        <h3 className="text-base font-bold mb-2 tracking-tight">Quick Start</h3>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Use the sidebar to navigate between modules. Each module lets you create, edit, search, and delete entries.
          All changes are saved to MongoDB and reflected live on your portfolio.
        </p>
      </div>
    </div>
  )
}
