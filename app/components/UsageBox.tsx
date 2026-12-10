'use client'

import { useEffect, useState } from 'react'

interface Props {
  slug: string
}

export default function UsageBox({ slug }: Props) {
  const [origin, setOrigin] = useState('https://your-server.com')
  const [copiedType, setCopiedType] = useState<'url' | 'curl' | null>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setOrigin(window.location.origin)
    }
  }, [])

  const displaySlug = slug || 'your-slug'
  const fullUrl = `${origin}/api/prompts/${displaySlug}`
  const curlCmd = `curl -H "x-api-key: $PROMPT_API_KEY" ${fullUrl}`

  async function copy(text: string, type: 'url' | 'curl') {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedType(type)
      setTimeout(() => setCopiedType(null), 1800)
    } catch {
      // Clipboard API may be unavailable
    }
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-800">
            GET
          </span>
          <code className="truncate font-mono text-xs text-gray-800">
            /api/prompts/{displaySlug}
          </code>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => copy(fullUrl, 'url')}
            className="rounded border border-gray-200 bg-white px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100 transition-colors"
          >
            {copiedType === 'url' ? 'Copied URL' : 'Copy URL'}
          </button>
          <button
            type="button"
            onClick={() => copy(curlCmd, 'curl')}
            className="rounded border border-gray-200 bg-white px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-gray-100 transition-colors"
          >
            {copiedType === 'curl' ? 'Copied curl' : 'Copy curl'}
          </button>
        </div>
      </div>

      <pre className="whitespace-pre-wrap break-all rounded-md bg-gray-900 px-3 py-2.5 font-mono text-xs text-gray-100">
        <code>{curlCmd}</code>
      </pre>
      <p className="text-xs text-gray-500">
        Returns <code className="font-mono text-gray-700">200 text/plain</code> with the raw
        markdown prompt. Protected by the{' '}
        <code className="font-mono text-gray-700">x-api-key</code> header.
      </p>
    </div>
  )
}
