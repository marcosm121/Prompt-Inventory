'use client'

import { updatePrompt, deletePrompt } from '@/lib/actions'

interface Props {
  id: string
  name: string
  slug: string
  content: string
}

export default function EditPromptForm({ id, name, slug, content }: Props) {
  const updateWithId = updatePrompt.bind(null, id)
  const deleteWithId = deletePrompt.bind(null, id)

  return (
    <div className="space-y-8">
      <form action={updateWithId} className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            name="name"
            defaultValue={name}
            required
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Slug <span className="text-gray-400 font-normal">(read-only)</span>
          </label>
          <input
            value={slug}
            readOnly
            className="w-full border border-gray-200 rounded px-3 py-2 text-sm font-mono bg-gray-50 text-gray-500 cursor-not-allowed"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Content (Markdown)</label>
          <textarea
            name="content"
            defaultValue={content}
            rows={18}
            required
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>
        <button
          type="submit"
          className="bg-black text-white px-5 py-2 rounded text-sm hover:bg-gray-800"
        >
          Save Changes
        </button>
      </form>

      <div className="border-t pt-6">
        <form action={deleteWithId}>
          <button
            type="submit"
            onClick={(e) => {
              if (!confirm('Delete this prompt? This cannot be undone.')) {
                e.preventDefault()
              }
            }}
            className="bg-red-600 text-white px-5 py-2 rounded text-sm hover:bg-red-700"
          >
            Delete Prompt
          </button>
        </form>
      </div>
    </div>
  )
}
