import CrudModule from '../components/CrudModule'
import { certificationsAPI } from '../api/client'

const columns = [
  { key: 'title', label: 'Title' },
  { key: 'issuer', label: 'Issuer' },
  { key: 'date', label: 'Date' },
  { key: 'verificationLink', label: 'Link',
    render: (val) => val ? <a href={val} target="_blank" rel="noreferrer" className="text-[var(--accent)] hover:underline text-xs">Verify →</a> : '—'
  },
]

const formFields = [
  { key: 'title', label: 'Title', type: 'text', required: true, placeholder: 'AWS Solutions Architect' },
  { key: 'issuer', label: 'Issuer', type: 'text', required: true, placeholder: 'Amazon Web Services' },
  { key: 'date', label: 'Date', type: 'text', placeholder: 'March 2024' },
  { key: 'file', label: 'Certificate File', type: 'file', accept: 'image/*,application/pdf' },
  { key: 'verificationLink', label: 'Verification Link', type: 'text', placeholder: 'https://...' },
  { key: 'order', label: 'Order', type: 'number', defaultValue: 0 },
]

export default function CertificationsPage() {
  return <CrudModule title="Certifications" api={certificationsAPI} columns={columns} formFields={formFields} />
}
