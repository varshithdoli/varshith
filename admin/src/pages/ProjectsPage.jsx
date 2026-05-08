import CrudModule from '../components/CrudModule'
import { projectsAPI } from '../api/client'

const columns = [
  { key: 'title', label: 'Title' },
  { key: 'category', label: 'Category',
    render: (val) => (
      <span className="px-2 py-0.5 rounded text-xs font-medium" style={{
        background: val === 'AI' ? '#7c3aed22' : val === 'Web' ? '#3b82f622' : val === 'FullStack' ? '#22c55e22' : '#f59e0b22',
        color: val === 'AI' ? '#a78bfa' : val === 'Web' ? '#60a5fa' : val === 'FullStack' ? '#4ade80' : '#fbbf24'
      }}>{val}</span>
    )
  },
  { key: 'featured', label: 'Featured',
    render: (val) => val ? <span className="text-[var(--success)]">★</span> : <span className="text-[var(--text-secondary)]">—</span>
  },
  { key: 'status', label: 'Status',
    render: (val) => (
      <span className={`px-2 py-0.5 rounded text-xs font-medium ${val === 'published' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'}`}>{val}</span>
    )
  },
]

const formFields = [
  { key: 'title', label: 'Title', type: 'text', required: true, placeholder: 'Project name' },
  { key: 'shortDescription', label: 'Short Description', type: 'textarea', placeholder: 'Brief overview (max 200 chars)' },
  { key: 'fullDescription', label: 'Full Description', type: 'textarea', placeholder: 'Detailed description' },
  { key: 'techStack', label: 'Tech Stack', type: 'tags', placeholder: 'React, Node.js, MongoDB' },
  { key: 'githubLink', label: 'GitHub Link', type: 'text', required: true, placeholder: 'https://github.com/...' },
  { key: 'liveLink', label: 'Live Link', type: 'text', placeholder: 'https://...' },
  { key: 'image', label: 'Project Image', type: 'file', accept: 'image/*' },
  { key: 'category', label: 'Category', type: 'select', options: [
    { value: 'Other', label: 'Other' },
    { value: 'AI', label: 'AI' },
    { value: 'Web', label: 'Web' },
    { value: 'FullStack', label: 'Full Stack' },
  ]},
  { key: 'featured', label: 'Featured', type: 'checkbox', checkLabel: 'Show as featured project' },
  { key: 'status', label: 'Status', type: 'select', options: [
    { value: 'draft', label: 'Draft' },
    { value: 'published', label: 'Published' },
  ]},
  { key: 'order', label: 'Order', type: 'number', placeholder: '0' },
]

export default function ProjectsPage() {
  return <CrudModule title="Projects" api={projectsAPI} columns={columns} formFields={formFields} />
}
