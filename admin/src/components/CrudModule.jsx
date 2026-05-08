import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { Search, Plus, Pencil, Trash2, X } from 'lucide-react'

/**
 * Reusable CRUD module component for admin panel.
 * Handles list view with search, add/edit modal, and delete.
 *
 * @param {Object} props
 * @param {string} props.title - Module title
 * @param {Object} props.api - API object with getAll, create, update, delete methods
 * @param {Array} props.columns - Column definitions: [{ key, label, render? }]
 * @param {Array} props.formFields - Form field definitions: [{ key, label, type, required?, options?, placeholder? }]
 * @param {Function} props.transformBeforeSave - Transform form data before API call
 */
export default function CrudModule({ title, api, columns, formFields, transformBeforeSave }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({})
  const [saving, setSaving] = useState(false)

  useEffect(() => { fetchItems() }, [])

  const fetchItems = async () => {
    try {
      setLoading(true)
      const { data } = await api.getAll()
      setItems(data.data || [])
    } catch (err) {
      toast.error('Failed to load ' + title.toLowerCase())
    } finally {
      setLoading(false)
    }
  }

  const openAdd = () => {
    setEditing(null)
    const defaults = {}
    formFields.forEach(f => {
      defaults[f.key] = f.defaultValue ?? (f.type === 'checkbox' ? false : f.type === 'number' ? 0 : '')
    })
    setForm(defaults)
    setShowModal(true)
  }

  const openEdit = (item) => {
    setEditing(item)
    const data = {}
    formFields.forEach(f => {
      let val = item[f.key]
      if (f.type === 'tags' && Array.isArray(val)) val = val.join(', ')
      data[f.key] = val ?? (f.type === 'checkbox' ? false : '')
    })
    setForm(data)
    setShowModal(true)
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      let payload = { ...form }

      // Process tags fields
      formFields.forEach(f => {
        if (f.type === 'tags' && typeof payload[f.key] === 'string') {
          payload[f.key] = payload[f.key].split(',').map(s => s.trim()).filter(Boolean)
        }
      })

      // Check for file fields — use FormData
      const hasFile = formFields.some(f => f.type === 'file' && form[f.key] instanceof File)
      if (hasFile || transformBeforeSave) {
        if (transformBeforeSave) {
          payload = transformBeforeSave(payload)
        }
      }

      if (hasFile) {
        const fd = new FormData()
        Object.entries(payload).forEach(([k, v]) => {
          if (v instanceof File) fd.append(k, v)
          else if (Array.isArray(v)) v.forEach(item => fd.append(k, item))
          else if (v !== undefined && v !== null) fd.append(k, v)
        })
        payload = fd
      }

      if (editing) {
        await api.update(editing._id, payload)
        toast.success(title.slice(0, -1) + ' updated')
      } else {
        await api.create(payload)
        toast.success(title.slice(0, -1) + ' created')
      }
      setShowModal(false)
      fetchItems()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this?')) return
    try {
      await api.delete(id)
      toast.success('Deleted successfully')
      setItems(prev => prev.filter(i => i._id !== id))
    } catch (err) {
      toast.error('Delete failed')
    }
  }

  const filteredItems = items.filter(item => {
    if (!search) return true
    const q = search.toLowerCase()
    return columns.some(col => {
      const val = item[col.key]
      if (!val) return false
      return String(val).toLowerCase().includes(q)
    })
  })

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold">{title}</h2>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" />
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent)] w-48"
            />
          </div>
          <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium rounded-lg transition-colors">
            <Plus size={16} /> Add
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin w-8 h-8 border-2 border-[var(--accent)] border-t-transparent rounded-full" />
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-20 text-[var(--text-secondary)]">
            {search ? 'No results found' : `No ${title.toLowerCase()} yet. Click "Add" to create one.`}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[var(--bg-tertiary)] border-b border-[var(--border-color)]">
                <tr>
                  {columns.map(col => (
                    <th key={col.key} className="text-left px-4 py-3 font-medium text-[var(--text-secondary)]">
                      {col.label}
                    </th>
                  ))}
                  <th className="px-4 py-3 font-medium text-[var(--text-secondary)] text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-color)]">
                {filteredItems.map(item => (
                  <tr key={item._id} className="hover:bg-[var(--bg-tertiary)]/50 transition-colors">
                    {columns.map(col => (
                      <td key={col.key} className="px-4 py-3 max-w-[200px] truncate">
                        {col.render ? col.render(item[col.key], item) : (
                          Array.isArray(item[col.key])
                            ? item[col.key].join(', ')
                            : String(item[col.key] ?? '—')
                        )}
                      </td>
                    ))}
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => openEdit(item)} className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-[var(--accent)]/10 rounded-md transition-colors">
                          <Pencil size={15} />
                        </button>
                        <button onClick={() => handleDelete(item._id)} className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--danger)] hover:bg-[var(--danger)]/10 rounded-md transition-colors">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-[var(--border-color)]">
              <h3 className="text-lg font-semibold">{editing ? 'Edit' : 'Add'} {title.replace(/s$/, '')}</h3>
              <button onClick={() => setShowModal(false)} className="p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                <X size={18} />
              </button>
            </div>
            <div className="p-4 space-y-4">
              {formFields.map(field => (
                <div key={field.key}>
                  <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
                    {field.label} {field.required && <span className="text-[var(--danger)]">*</span>}
                  </label>
                  {field.type === 'textarea' || field.type === 'markdown' ? (
                    <textarea
                      rows={field.type === 'markdown' ? 8 : 3}
                      value={form[field.key] || ''}
                      onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                      placeholder={field.placeholder || ''}
                      className="w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent)] resize-y"
                    />
                  ) : field.type === 'select' ? (
                    <select
                      value={form[field.key] || ''}
                      onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
                    >
                      {field.options?.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  ) : field.type === 'checkbox' ? (
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={!!form[field.key]}
                        onChange={e => setForm({ ...form, [field.key]: e.target.checked })}
                        className="w-4 h-4 accent-[var(--accent)]"
                      />
                      <span className="text-sm text-[var(--text-primary)]">{field.checkLabel || 'Enable'}</span>
                    </label>
                  ) : field.type === 'file' ? (
                    <div>
                      <input
                        type="file"
                        accept={field.accept || 'image/*'}
                        onChange={e => setForm({ ...form, [field.key]: e.target.files[0] })}
                        className="w-full text-sm text-[var(--text-secondary)] file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-[var(--accent)] file:text-white file:cursor-pointer"
                      />
                      {editing && typeof editing[field.key] === 'string' && editing[field.key] && (
                        <p className="text-xs text-[var(--text-secondary)] mt-1">Current: {editing[field.key].split('/').pop()}</p>
                      )}
                    </div>
                  ) : field.type === 'tags' ? (
                    <input
                      type="text"
                      value={form[field.key] || ''}
                      onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                      placeholder={field.placeholder || 'Tag1, Tag2, Tag3'}
                      className="w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent)]"
                    />
                  ) : (
                    <input
                      type={field.type || 'text'}
                      value={form[field.key] ?? ''}
                      onChange={e => setForm({ ...form, [field.key]: field.type === 'number' ? Number(e.target.value) : e.target.value })}
                      placeholder={field.placeholder || ''}
                      className="w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent)]"
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-end gap-3 p-4 border-t border-[var(--border-color)]">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                Cancel
              </button>
              <button onClick={handleSave} disabled={saving} className="px-5 py-2 bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-50 text-white text-sm font-medium rounded-lg transition-colors">
                {saving ? 'Saving...' : editing ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
