import CrudModule from '../components/CrudModule'
import { activitiesAPI } from '../api/client'

const columns = [
  { key: 'title', label: 'Title' },
  { key: 'type', label: 'Type',
    render: (val) => <span className="px-2 py-0.5 rounded text-xs font-medium bg-cyan-500/10 text-cyan-400 capitalize">{val}</span>
  },
  { key: 'date', label: 'Date' },
  { key: 'images', label: 'Images', render: (val) => `${val?.length || 0} image(s)` },
]

const formFields = [
  { key: 'title', label: 'Title', type: 'text', required: true, placeholder: 'Hackathon participation' },
  { key: 'description', label: 'Description', type: 'textarea', placeholder: 'Describe the activity...' },
  { key: 'type', label: 'Type', type: 'select', options: [
    { value: 'other', label: 'Other' },
    { value: 'hackathon', label: 'Hackathon' },
    { value: 'workshop', label: 'Workshop' },
    { value: 'community', label: 'Community' },
    { value: 'open-source', label: 'Open Source' },
    { value: 'volunteering', label: 'Volunteering' },
  ]},
  { key: 'date', label: 'Date', type: 'text', placeholder: 'April 2024' },
  { key: 'order', label: 'Order', type: 'number', defaultValue: 0 },
]

export default function ActivitiesPage() {
  return <CrudModule title="Activities" api={activitiesAPI} columns={columns} formFields={formFields} />
}
