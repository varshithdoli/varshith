import CrudModule from '../components/CrudModule'
import { skillsAPI } from '../api/client'

const columns = [
  { key: 'name', label: 'Skill' },
  { key: 'category', label: 'Category',
    render: (val) => <span className="px-2 py-0.5 rounded text-xs font-medium bg-purple-500/10 text-purple-400">{val}</span>
  },
  { key: 'priority', label: 'Priority' },
]

const formFields = [
  { key: 'name', label: 'Skill Name', type: 'text', required: true, placeholder: 'React' },
  { key: 'category', label: 'Category', type: 'text', required: true, placeholder: 'Languages / Frameworks / AI-ML / DevOps / Databases / Tools' },
  { key: 'icon', label: 'Icon ID', type: 'text', placeholder: 'SiReact (from react-icons/si)' },
  { key: 'priority', label: 'Priority', type: 'number', placeholder: '0 (higher = shown first)', defaultValue: 0 },
]

export default function SkillsPage() {
  return <CrudModule title="Skills" api={skillsAPI} columns={columns} formFields={formFields} />
}
