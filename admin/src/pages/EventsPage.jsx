import CrudModule from '../components/CrudModule'
import { eventsAPI } from '../api/client'

const columns = [
  { key: 'name', label: 'Event' },
  { key: 'role', label: 'Role' },
  { key: 'outcome', label: 'Outcome' },
  { key: 'date', label: 'Date' },
]

const formFields = [
  { key: 'name', label: 'Event Name', type: 'text', required: true },
  { key: 'role', label: 'Your Role', type: 'text', placeholder: 'Participant / Organizer / Speaker' },
  { key: 'description', label: 'Description', type: 'textarea' },
  { key: 'outcome', label: 'Outcome', type: 'text', placeholder: 'Winner / Runner-up' },
  { key: 'date', label: 'Date', type: 'text' },
  { key: 'order', label: 'Order', type: 'number', defaultValue: 0 },
]

export default function EventsPage() {
  return <CrudModule title="Events" api={eventsAPI} columns={columns} formFields={formFields} />
}
