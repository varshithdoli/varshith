import { useState, useEffect } from 'react'
import { projectsAPI, blogsAPI, skillsAPI, experienceAPI, certificationsAPI, activitiesAPI, achievementsAPI, educationAPI, eventsAPI, currentlyBuildingAPI } from '../api/client'
import { FolderKanban, FileText, Zap, Briefcase, Award, Activity, Trophy, GraduationCap, Calendar, Rocket } from 'lucide-react'

const modules = [
  { key: 'projects', label: 'Projects', icon: FolderKanban, api: projectsAPI, color: '#7c3aed' },
  { key: 'blogs', label: 'Blogs', icon: FileText, api: blogsAPI, color: '#3b82f6' },
  { key: 'skills', label: 'Skills', icon: Zap, api: skillsAPI, color: '#f59e0b' },
  { key: 'experience', label: 'Experience', icon: Briefcase, api: experienceAPI, color: '#22c55e' },
  { key: 'certifications', label: 'Certifications', icon: Award, api: certificationsAPI, color: '#ec4899' },
  { key: 'activities', label: 'Activities', icon: Activity, api: activitiesAPI, color: '#06b6d4' },
  { key: 'achievements', label: 'Achievements', icon: Trophy, api: achievementsAPI, color: '#eab308' },
  { key: 'education', label: 'Education', icon: GraduationCap, api: educationAPI, color: '#8b5cf6' },
  { key: 'events', label: 'Events', icon: Calendar, api: eventsAPI, color: '#f97316' },
  { key: 'building', label: 'Building', icon: Rocket, api: currentlyBuildingAPI, color: '#14b8a6' },
]

export default function Dashboard() {
  const [counts, setCounts] = useState({})
  const [loading, setLoading] = useState(true)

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
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Dashboard</h2>
        <p className="text-sm text-[var(--text-secondary)] mt-1">Overview of your portfolio content</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {modules.map(m => (
          <div key={m.key} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-4 hover:border-[var(--accent)] transition-colors group">
            <div className="flex items-center justify-between mb-3">
              <m.icon size={20} style={{ color: m.color }} />
              {loading ? (
                <div className="w-6 h-6 rounded bg-[var(--bg-tertiary)] animate-pulse" />
              ) : (
                <span className="text-2xl font-bold">{counts[m.key] ?? 0}</span>
              )}
            </div>
            <p className="text-xs text-[var(--text-secondary)] font-medium">{m.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-6">
        <h3 className="text-lg font-semibold mb-2">Quick Start</h3>
        <p className="text-sm text-[var(--text-secondary)]">
          Use the sidebar to navigate between modules. Each module lets you create, edit, search, and delete entries.
          All changes are saved to MongoDB and reflected live on your portfolio.
        </p>
      </div>
    </div>
  )
}
