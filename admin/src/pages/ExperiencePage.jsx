import CrudModule from '../components/CrudModule'
import { experienceAPI } from '../api/client'

const columns = [
  { key: 'role', label: 'Role' },
  { key: 'company', label: 'Company' },
  { key: 'type', label: 'Type',
    render: (val) => <span className="px-2 py-0.5 rounded text-xs font-medium bg-blue-500/10 text-blue-400 capitalize">{val}</span>
  },
  { key: 'startDate', label: 'Period', render: (_, item) => `${item.startDate || ''} — ${item.endDate || 'Present'}` },
]

const formFields = [
  { key: 'role', label: 'Role', type: 'text', required: true, placeholder: 'Full Stack Developer' },
  { key: 'company', label: 'Company', type: 'text', placeholder: 'Company name' },
  { key: 'type', label: 'Type', type: 'select', options: [
    { value: 'internship', label: 'Internship' },
    { value: 'freelance', label: 'Freelance' },
    { value: 'part-time', label: 'Part-time' },
    { value: 'full-time', label: 'Full-time' },
    { value: 'volunteer', label: 'Volunteer' },
  ]},
  { key: 'startDate', label: 'Start Date', type: 'text', placeholder: 'Jan 2024' },
  { key: 'endDate', label: 'End Date', type: 'text', placeholder: 'Present' },
  { key: 'description', label: 'Description', type: 'textarea', placeholder: 'What you did...' },
  { key: 'techStack', label: 'Tech Stack', type: 'tags', placeholder: 'React, Node.js' },
  { key: 'impact', label: 'Impact', type: 'textarea', placeholder: 'Key achievements / metrics' },
  { key: 'order', label: 'Order', type: 'number', defaultValue: 0 },
]

export default function ExperiencePage() {
  return <CrudModule title="Experience" api={experienceAPI} columns={columns} formFields={formFields} />
}
