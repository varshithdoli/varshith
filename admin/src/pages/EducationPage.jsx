import CrudModule from '../components/CrudModule'
import { educationAPI } from '../api/client'

const columns = [
  { key: 'institution', label: 'Institution' },
  { key: 'degree', label: 'Degree' },
  { key: 'location', label: 'Location' },
  { key: 'startYear', label: 'Period', render: (_, item) => `${item.startYear || ''} — ${item.endYear || 'Present'}` },
]

const formFields = [
  { key: 'institution', label: 'Institution', type: 'text', required: true },
  { key: 'degree', label: 'Degree', type: 'text', required: true },
  { key: 'location', label: 'Location', type: 'text' },
  { key: 'startYear', label: 'Start Year', type: 'text', placeholder: '2021' },
  { key: 'endYear', label: 'End Year', type: 'text', placeholder: '2025 or Present' },
  { key: 'description', label: 'Description', type: 'textarea' },
  { key: 'grade', label: 'Grade/GPA', type: 'text' },
  { key: 'order', label: 'Order', type: 'number', defaultValue: 0 },
]

export default function EducationPage() {
  return <CrudModule title="Education" api={educationAPI} columns={columns} formFields={formFields} />
}
