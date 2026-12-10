'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import EndpointBadge from './EndpointBadge'

export interface PromptSummary {
  id: string
  name: string
  slug: string
  content: string
  updatedAt: string
}

interface Props {
  prompts: PromptSummary[]
}

const STATUS_MESSAGES: Record<string, string> = {
  created: 'Prompt created and live on its API endpoint.',
  updated: 'Prompt updated — changes are live immediately.',
  deleted: 'Prompt deleted.',
}

function firstLineSnippet(content: string): string {
  const cleaned = content
    .split('\n')
    .map((line) => line.replace(/^#+\s*/, '').trim())
    .find((line) => line.length > 0)
  return cleaned ?? ''
}

export default function PromptList({ prompts }: Props) {
  const [query, setQuery] = useState('')
  const searchParams = useSearchParams()
  const router = useRouter()
  const status = searchParams.get('status')
  const [toast, setToast] = useState<string | null>(
    status && STATUS_MESSAGES[status] ? STATUS_MESSAGES[status] : null
  )

  useEffect(() => {
    if (status && STATUS_MESSAGES[status]) {
      setToast(STATUS_MESSAGES[status])
      const timer = setTimeout(() => setToast(null), 4000)
      router.replace('/', { scroll: false })
      return () => clearTimeout(timer)
    }
  }, [status, router])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return prompts
    return prompts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q)
    )
  }, [prompts, query])

  return (
    <div className="space-y-5">
      {toast && (
        <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-900">
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-xs font-medium text-emerald-700 hover:text-emerald-950"
          >
            Dismiss
          </button>
        </div>
      )}

      {prompts.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 p-10 text-center">
          <p className="text-sm text-gray-500">No prompts yet. Create one to expose your first API endpoint.</p>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between gap-3">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search prompts by name, slug, or content..."
              className="w-full max-w-sm rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
            <span className="shrink-0 text-xs text-gray-400">
              {filtered.length} of {prompts.length} {prompts.length === 1 ? 'prompt' : 'prompts'}
            </span>
          </div>

          {filtered.length === 0 ? (
            <p className="py-6 text-center text-sm text-gray-500">
              No prompts matching &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <div className="rounded-lg border border-gray-200 overflow-hidden">
              <table className="w-full table-fixed text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50/80 text-xs uppercase tracking-wide text-gray-500">
                    <th className="w-[34%] py-2.5 px-4 font-medium">Prompt</th>
                    <th className="w-[46%] py-2.5 px-4 font-medium">Endpoint</th>
                    <th className="w-[12%] py-2.5 px-4 font-medium">Updated</th>
                    <th className="w-[8%] py-2.5 px-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.map((p) => {
                    const snippet = firstLineSnippet(p.content)
                    return (
                      <tr key={p.id} className="hover:bg-gray-50/70 transition-colors">
                        <td className="py-3.5 px-4">
                          <Link
                            href={`/prompts/${p.id}`}
                            className="block truncate font-medium text-gray-900 hover:underline"
                          >
                            {p.name}
                          </Link>
                          {snippet && (
                            <p className="mt-0.5 truncate text-xs text-gray-400">{snippet}</p>
                          )}
                        </td>
                        <td className="py-3.5 px-4">
                          <EndpointBadge slug={p.slug} />
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap text-xs text-gray-400 tabular-nums">
                          {new Date(p.updatedAt).toLocaleDateString()}
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <Link
                            href={`/prompts/${p.id}`}
                            className="text-xs font-medium text-blue-600 hover:underline"
                          >
                            Edit
                          </Link>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  )
}
