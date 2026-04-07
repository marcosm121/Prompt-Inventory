'use client'

import { useState } from 'react'
import { slugify } from '@/lib/slugify'
import { createPrompt } from '@/lib/actions'

export default function NewPromptForm() {
  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')
  const [slugEdited, setSlugEdited] = useState(false)

  function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value
    setName(val)
    if (!slugEdited) setSlug(slugify(val))
  }

  return (
    <form action={createPrompt} className="space-y-5">
      <div>
        <label className="block text-sm font-medium mb-1">Name</label>
        <input
          name="name"
          value={name}
          onChange={handleNameChange}
          required
          placeholder="e.g. Onboarding Email"
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">
          Slug <span className="text-gray-400 font-normal">(used in API URL, cannot be changed later)</span>
        </label>
        <input
          name="slug"
          value={slug}
          onChange={(e) => { setSlug(e.target.value); setSlugEdited(true) }}
          required
          placeholder="e.g. onboarding-email"
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-black"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Content (Markdown)</label>
        <textarea
          name="content"
          rows={18}
          required
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-black"
        />
      </div>
      <button
        type="submit"
        className="bg-black text-white px-5 py-2 rounded text-sm hover:bg-gray-800"
      >
        Save Prompt
      </button>
    </form>
  )
}
