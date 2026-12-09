'use client'

import { Fragment, useState } from 'react'

interface Props {
  defaultValue?: string
}

function renderInline(text: string) {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-gray-900">
          {token.slice(2, -2)}
        </strong>
      )
    }
    if (token.startsWith('`') && token.endsWith('`')) {
      return (
        <code
          key={idx}
          className="rounded bg-gray-100 px-1 py-0.5 font-mono text-xs text-gray-800"
        >
          {token.slice(1, -1)}
        </code>
      )
    }
    return <Fragment key={idx}>{token}</Fragment>
  })
}

function MarkdownPreview({ content }: { content: string }) {
  if (!content.trim()) {
    return <p className="text-sm italic text-gray-400">Nothing to preview yet.</p>
  }

  const lines = content.split('\n')
  const blocks: React.ReactNode[] = []
  let listItems: string[] = []

  const flushList = (key: string) => {
    if (listItems.length === 0) return
    blocks.push(
      <ul key={key} className="list-disc pl-5 space-y-1 text-sm text-gray-700">
        {listItems.map((item, i) => (
          <li key={i}>{renderInline(item)}</li>
        ))}
      </ul>
    )
    listItems = []
  }

  lines.forEach((line, index) => {
    const trimmed = line.trim()
    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      listItems.push(trimmed.slice(2))
      return
    }
    flushList(`list-${index}`)

    if (!trimmed) return

    if (trimmed.startsWith('### ')) {
      blocks.push(
        <h3 key={index} className="text-sm font-semibold text-gray-900 pt-2">
          {renderInline(trimmed.slice(4))}
        </h3>
      )
    } else if (trimmed.startsWith('## ')) {
      blocks.push(
        <h2 key={index} className="text-base font-semibold text-gray-900 pt-2">
          {renderInline(trimmed.slice(3))}
        </h2>
      )
    } else if (trimmed.startsWith('# ')) {
      blocks.push(
        <h1 key={index} className="text-lg font-bold text-gray-900 pt-1">
          {renderInline(trimmed.slice(2))}
        </h1>
      )
    } else {
      blocks.push(
        <p key={index} className="text-sm leading-relaxed text-gray-700">
          {renderInline(trimmed)}
        </p>
      )
    }
  })

  flushList('list-end')

  return <div className="space-y-2">{blocks}</div>
}

export default function MarkdownEditor({ defaultValue = '' }: Props) {
  const [content, setContent] = useState(defaultValue)
  const [tab, setTab] = useState<'write' | 'preview'>('write')

  const chars = content.length
  const words = content.trim() ? content.trim().split(/\s+/).length : 0
  const approxTokens = chars > 0 ? Math.ceil(chars / 4) : 0

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="block text-sm font-medium text-gray-900">Content (Markdown)</label>
        <div className="inline-flex rounded-md border border-gray-200 bg-gray-50 p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setTab('write')}
            className={`rounded px-2.5 py-1 font-medium transition-colors ${
              tab === 'write' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Write
          </button>
          <button
            type="button"
            onClick={() => setTab('preview')}
            className={`rounded px-2.5 py-1 font-medium transition-colors ${
              tab === 'preview'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Preview
          </button>
        </div>
      </div>

      <textarea
        name="content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={16}
        required
        placeholder="# Role&#10;Write your system or task prompt in Markdown..."
        className={`w-full rounded-md border border-gray-300 px-3 py-2.5 font-mono text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-black ${
          tab === 'preview' ? 'hidden' : 'block'
        }`}
      />

      {tab === 'preview' && (
        <div className="min-h-[380px] w-full rounded-md border border-gray-200 bg-gray-50/60 p-4">
          <MarkdownPreview content={content} />
        </div>
      )}

      <div className="mt-1.5 flex items-center justify-between text-xs text-gray-400">
        <span>Served verbatim as plain text via HTTP</span>
        <span className="font-mono tabular-nums">
          {chars.toLocaleString()} chars · {words.toLocaleString()} words · ~{approxTokens.toLocaleString()} tokens
        </span>
      </div>
    </div>
  )
}
