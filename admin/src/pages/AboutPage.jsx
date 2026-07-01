import { useState, useEffect } from 'react'
import { aboutAPI } from '../api/client'
import toast from 'react-hot-toast'
import { Save, Loader2 } from 'lucide-react'

export default function AboutPage() {
  const [form, setForm] = useState({ intro: '', tagline: '', email: '', github: '', linkedin: '', twitter: '', location: '' })
  const [profileImage, setProfileImage] = useState(null)
  const [currentImage, setCurrentImage] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await aboutAPI.get()
        const d = data.data
        setForm({ intro: d.intro || '', tagline: d.tagline || '', email: d.email || '', github: d.github || '', linkedin: d.linkedin || '', twitter: d.twitter || '', location: d.location || '', resumeUrl: d.resumeUrl || '' })
        setCurrentImage(d.profileImage)
      } catch {
        toast.error('Failed to load about content')
      } finally { setLoading(false) }
    }
    fetch()
  }, [])

  const handleSave = async () => {
    setSaving(true)
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]) => { if (v) fd.append(k, v) })
      if (profileImage) fd.append('profileImage', profileImage)
      await aboutAPI.update(fd)
      toast.success('About updated!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed')
    } finally { setSaving(false) }
  }

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin w-8 h-8 border-2 border-[var(--accent)] border-t-transparent rounded-full" /></div>

  const fields = [
    { key: 'tagline', label: 'Tagline', placeholder: 'Full Stack Developer | AI/ML Enthusiast' },
    { key: 'email', label: 'Email', placeholder: 'your@email.com' },
    { key: 'github', label: 'GitHub URL', placeholder: 'https://github.com/...' },
    { key: 'linkedin', label: 'LinkedIn URL', placeholder: 'https://linkedin.com/in/...' },
    { key: 'twitter', label: 'Twitter URL', placeholder: 'https://twitter.com/...' },
    { key: 'location', label: 'Location', placeholder: 'India' },
    { key: 'resumeUrl', label: 'Resume URL', placeholder: 'https://...' },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">About Editor</h2>
        <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 px-4 py-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-50 text-white text-sm font-medium rounded-lg transition-colors">
          {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>

      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-6 space-y-5">
        {/* Profile Image */}
        <div>
          <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Profile Image</label>
          <div className="flex items-center gap-4">
            {(currentImage || profileImage) && (
              <img src={profileImage ? URL.createObjectURL(profileImage) : currentImage} alt="Profile" className="w-16 h-16 rounded-full object-cover border-2 border-[var(--border-color)]" />
            )}
            <input type="file" accept="image/*" onChange={e => setProfileImage(e.target.files[0])} className="text-sm text-[var(--text-secondary)] file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-sm file:bg-[var(--accent)] file:text-white file:cursor-pointer" />
          </div>
        </div>

        {/* Intro */}
        <div>
          <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">Intro</label>
          <textarea rows={4} value={form.intro} onChange={e => setForm({...form, intro: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] resize-y" />
        </div>

        {/* Other Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fields.map(f => (
            <div key={f.key}>
              <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">{f.label}</label>
              <input type="text" value={form[f.key] || ''} onChange={e => setForm({...form, [f.key]: e.target.value})} placeholder={f.placeholder} className="w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent)]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
