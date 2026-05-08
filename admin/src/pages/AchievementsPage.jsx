import CrudModule from '../components/CrudModule'
import { achievementsAPI } from '../api/client'

const columns = [
  { key: 'title', label: 'Title' },
  { key: 'date', label: 'Date' },
  { key: 'proof', label: 'Proof',
    render: (val) => val ? <a href={val} target="_blank" rel="noreferrer" className="text-[var(--accent)] hover:underline text-xs">View</a> : '—'
  },
]

const formFields = [
  { key: 'title', label: 'Title', type: 'text', required: true },
  { key: 'description', label: 'Description', type: 'textarea' },
  { key: 'date', label: 'Date', type: 'text', placeholder: '2024' },
  { key: 'proof', label: 'Proof URL', type: 'text' },
  { key: 'order', label: 'Order', type: 'number', defaultValue: 0 },
]

export default function AchievementsPage() {
  return <CrudModule title="Achievements" api={achievementsAPI} columns={columns} formFields={formFields} />
}
