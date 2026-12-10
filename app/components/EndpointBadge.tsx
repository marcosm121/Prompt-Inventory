'use client'

import { useState } from 'react'

interface Props {
  slug: string
}

export default function EndpointBadge({ slug }: Props) {
  const [copied, setCopied] = useState(false)
  const path = `/api/prompts/${slug}`

  async function handleCopy() {
    const url = `${window.location.origin}${path}`
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard API may be unavailable in insecure contexts
    }
  }

  return (
    <div className="flex items-center gap-1.5 min-w-0 max-w-full">
      <span className="inline-flex items-center gap-1.5 min-w-0 rounded-md border border-gray-200 bg-gray-50 px-2 py-1 font-mono text-xs text-gray-700">
        <span className="shrink-0 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">
          GET
        </span>
        <span className="truncate" title={path}>{path}</span>
      </span>
      <button
        type="button"
        onClick={handleCopy}
        title="Copy full endpoint URL"
        className="shrink-0 rounded border border-gray-200 px-2 py-1 text-xs text-gray-500 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900 transition-colors"
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  )
}
