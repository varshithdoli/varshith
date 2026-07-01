import { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import { Search, Plus, Pencil, Trash2, X } from 'lucide-react'

/**
 * Reusable CRUD module component for admin panel.
 */
export default function CrudModule({ title, api, columns, formFields, transformBeforeSave }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({})
  const [saving, setSaving] = useState(false)

  const fetchItems = useCallback(async () => {
    try {
      setLoading(true)
      const { data } = await api.getAll()
      setItems(data.data || [])
    } catch {
      toast.error('Failed to load ' + title.toLowerCase())
    } finally {
      setLoading(false)
    }
  }, [api, title])

  useEffect(() => { fetchItems() }, [fetchItems])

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

      formFields.forEach(f => {
        if (f.type === 'tags' && typeof payload[f.key] === 'string') {
          payload[f.key] = payload[f.key].split(',').map(s => s.trim()).filter(Boolean)
        }
      })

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
        toast.success(title.replace(/s$/, '') + ' updated')
      } else {
        await api.create(payload)
        toast.success(title.replace(/s$/, '') + ' created')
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
    } catch {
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
        <div>
          <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{filteredItems.length} {title.toLowerCase()} total</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2.5 rounded-xl text-sm w-52"
              style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', outline: 'none' }}
            />
          </div>
          <button onClick={openAdd} className="btn-primary flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] cursor-pointer">
            <Plus size={15} /> Add New
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <div className="w-8 h-8 rounded-full animate-spin" style={{ border: '2px solid var(--border-color)', borderTopColor: 'var(--accent)' }} />
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-24" style={{ color: 'var(--text-muted)' }}>
            <p className="text-sm">{search ? 'No results found' : `No ${title.toLowerCase()} yet`}</p>
            {!search && <p className="text-xs mt-1">Click "Add New" to create one</p>}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                  {columns.map(col => (
                    <th key={col.key} className="text-left px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider"
                      style={{ color: 'var(--text-muted)', letterSpacing: '0.06em' }}>
                      {col.label}
                    </th>
                  ))}
                  <th className="px-5 py-3.5 text-right text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--text-muted)', letterSpacing: '0.06em' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map(item => (
                  <tr key={item._id} className="hover:bg-white/[0.02] transition-colors" style={{ borderBottom: '1px solid var(--border-color)' }}>
                    {columns.map(col => (
                      <td key={col.key} className="px-5 py-3.5 max-w-[220px] truncate text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                        {col.render ? col.render(item[col.key], item) : (
                          Array.isArray(item[col.key])
                            ? item[col.key].join(', ')
                            : String(item[col.key] ?? '—')
                        )}
                      </td>
                    ))}
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => openEdit(item)}
                          className="p-2 rounded-lg transition-all duration-200 cursor-pointer"
                          style={{ color: 'var(--text-muted)' }}
                          onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.background = 'var(--accent-subtle)' }}
                          onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent' }}>
                          <Pencil size={14} />
                        </button>
                        <button onClick={() => handleDelete(item._id)}
                          className="p-2 rounded-lg transition-all duration-200 cursor-pointer"
                          style={{ color: 'var(--text-muted)' }}
                          onMouseEnter={e => { e.currentTarget.style.color = 'var(--danger)'; e.currentTarget.style.background = 'rgba(239,68,68,0.08)' }}
                          onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent' }}>
                          <Trash2 size={14} />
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}>
          <div className="glass-card w-full max-w-lg max-h-[90vh] overflow-y-auto" style={{ boxShadow: '0 25px 60px rgba(0,0,0,0.5)' }}>
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5" style={{ borderBottom: '1px solid var(--border-color)' }}>
              <h3 className="text-lg font-bold tracking-tight">{editing ? 'Edit' : 'Add'} {title.replace(/s$/, '')}</h3>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg transition-colors cursor-pointer hover:bg-white/5" style={{ color: 'var(--text-muted)' }}>
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-4">
              {formFields.map(field => (
                <div key={field.key}>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider mb-2"
                    style={{ color: 'var(--text-secondary)', letterSpacing: '0.06em' }}>
                    {field.label} {field.required && <span style={{ color: 'var(--danger)' }}>*</span>}
                  </label>
                  {field.type === 'textarea' || field.type === 'markdown' ? (
                    <textarea
                      rows={field.type === 'markdown' ? 8 : 3}
                      value={form[field.key] || ''}
                      onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                      placeholder={field.placeholder || ''}
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm resize-y"
                      style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', outline: 'none' }}
                    />
                  ) : field.type === 'select' ? (
                    <select
                      value={form[field.key] || ''}
                      onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm"
                      style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', outline: 'none' }}
                    >
                      {field.options?.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  ) : field.type === 'checkbox' ? (
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={!!form[field.key]}
                        onChange={e => setForm({ ...form, [field.key]: e.target.checked })}
                        className="w-4 h-4 rounded"
                        style={{ accentColor: 'var(--accent)' }}
                      />
                      <span className="text-sm" style={{ color: 'var(--text-primary)' }}>{field.checkLabel || 'Enable'}</span>
                    </label>
                  ) : field.type === 'file' ? (
                    <div>
                      <input
                        type="file"
                        accept={field.accept || 'image/*'}
                        onChange={e => setForm({ ...form, [field.key]: e.target.files[0] })}
                        className="w-full text-sm file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:cursor-pointer"
                        style={{ color: 'var(--text-secondary)' }}
                      />
                      {editing && typeof editing[field.key] === 'string' && editing[field.key] && (
                        <p className="text-xs mt-1.5" style={{ color: 'var(--text-muted)' }}>Current: {editing[field.key].split('/').pop()}</p>
                      )}
                    </div>
                  ) : field.type === 'tags' ? (
                    <input
                      type="text"
                      value={form[field.key] || ''}
                      onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                      placeholder={field.placeholder || 'Tag1, Tag2, Tag3'}
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm"
                      style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', outline: 'none' }}
                    />
                  ) : (
                    <input
                      type={field.type || 'text'}
                      value={form[field.key] ?? ''}
                      onChange={e => setForm({ ...form, [field.key]: field.type === 'number' ? Number(e.target.value) : e.target.value })}
                      placeholder={field.placeholder || ''}
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm"
                      style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', outline: 'none' }}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3 p-5" style={{ borderTop: '1px solid var(--border-color)' }}>
              <button onClick={() => setShowModal(false)}
                className="px-5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer hover:bg-white/5"
                style={{ color: 'var(--text-secondary)' }}>
                Cancel
              </button>
              <button onClick={handleSave} disabled={saving}
                className="btn-primary px-6 py-2.5 rounded-xl text-sm">
                {saving ? 'Saving...' : editing ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
