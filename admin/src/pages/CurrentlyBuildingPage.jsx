import CrudModule from '../components/CrudModule'
import { currentlyBuildingAPI } from '../api/client'

const columns = [
  { key: 'name', label: 'Project' },
  { key: 'status', label: 'Status',
    render: (val) => {
      const colors = { 'planning': 'text-blue-400 bg-blue-500/10', 'in-progress': 'text-yellow-400 bg-yellow-500/10', 'almost-done': 'text-green-400 bg-green-500/10', 'on-hold': 'text-gray-400 bg-gray-500/10' }
      return <span className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${colors[val] || ''}`}>{val}</span>
    }
  },
  { key: 'progress', label: 'Progress',
    render: (val) => (
      <div className="flex items-center gap-2">
        <div className="w-20 h-1.5 bg-[var(--bg-tertiary)] rounded-full overflow-hidden">
          <div className="h-full bg-[var(--accent)] rounded-full" style={{ width: `${val}%` }} />
        </div>
        <span className="text-xs">{val}%</span>
      </div>
    )
  },
]

const formFields = [
  { key: 'name', label: 'Project Name', type: 'text', required: true },
  { key: 'description', label: 'Description', type: 'textarea' },
  { key: 'techStack', label: 'Tech Stack', type: 'tags', placeholder: 'React, Python, TensorFlow' },
  { key: 'progress', label: 'Progress (%)', type: 'number', defaultValue: 0 },
  { key: 'status', label: 'Status', type: 'select', options: [
    { value: 'planning', label: 'Planning' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'almost-done', label: 'Almost Done' },
    { value: 'on-hold', label: 'On Hold' },
  ]},
  { key: 'githubLink', label: 'GitHub Link', type: 'text' },
  { key: 'order', label: 'Order', type: 'number', defaultValue: 0 },
]

export default function CurrentlyBuildingPage() {
  return <CrudModule title="Currently Building" api={currentlyBuildingAPI} columns={columns} formFields={formFields} />
}
