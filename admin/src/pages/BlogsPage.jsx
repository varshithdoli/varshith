import CrudModule from '../components/CrudModule'
import { blogsAPI } from '../api/client'

const columns = [
  { key: 'title', label: 'Title' },
  { key: 'slug', label: 'Slug', render: (val) => <code className="text-xs text-[var(--accent)]">{val}</code> },
  { key: 'tags', label: 'Tags', render: (val) => val?.length ? val.slice(0, 3).join(', ') : '—' },
  { key: 'published', label: 'Published',
    render: (val) => (
      <span className={`px-2 py-0.5 rounded text-xs font-medium ${val ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'}`}>
        {val ? 'Published' : 'Draft'}
      </span>
    )
  },
  { key: 'readTime', label: 'Read', render: (val) => `${val || 1} min` },
]

const formFields = [
  { key: 'title', label: 'Title', type: 'text', required: true, placeholder: 'Blog post title' },
  { key: 'content', label: 'Content (Markdown)', type: 'markdown', required: true, placeholder: '# My Post\n\nWrite your content here...' },
  { key: 'coverImage', label: 'Cover Image', type: 'file', accept: 'image/*' },
  { key: 'tags', label: 'Tags', type: 'tags', placeholder: 'AI, Tutorial, React' },
  { key: 'published', label: 'Published', type: 'checkbox', checkLabel: 'Publish this post' },
]

export default function BlogsPage() {
  return <CrudModule title="Blogs" api={blogsAPI} columns={columns} formFields={formFields} />
}
