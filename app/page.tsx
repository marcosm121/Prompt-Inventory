import { Suspense } from 'react'
import Link from 'next/link'
import { connectDB } from '@/lib/mongodb'
import Prompt from '@/lib/models/Prompt'
import PromptList, { type PromptSummary } from './components/PromptList'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  await connectDB()
  const rawPrompts = await Prompt.find().sort({ updatedAt: -1 }).lean()

  const prompts: PromptSummary[] = rawPrompts.map((p) => ({
    id: String(p._id),
    name: p.name,
    slug: p.slug,
    content: p.content,
    updatedAt: new Date(p.updatedAt).toISOString(),
  }))

  return (
    <main className="max-w-5xl mx-auto p-6 sm:p-8">
      <div className="flex flex-wrap justify-between items-start gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Prompt Inventory</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage and serve production LLM prompts over HTTP without redeploying.
          </p>
        </div>
        <Link
          href="/prompts/new"
          className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 text-sm font-medium transition-colors"
        >
          + New Prompt
        </Link>
      </div>

      <Suspense fallback={null}>
        <PromptList prompts={prompts} />
      </Suspense>
    </main>
  )
}
