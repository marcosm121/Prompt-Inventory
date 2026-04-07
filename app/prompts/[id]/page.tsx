import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connectDB } from '@/lib/mongodb'
import Prompt from '@/lib/models/Prompt'
import EditPromptForm from './EditPromptForm'

export default async function EditPromptPage({ params }: { params: { id: string } }) {
  await connectDB()
  const prompt = await Prompt.findById(params.id).lean()

  if (!prompt) notFound()

  return (
    <main className="max-w-3xl mx-auto p-8">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/" className="text-sm text-gray-500 hover:text-black">
          ← Back
        </Link>
        <h1 className="text-2xl font-bold">Edit Prompt</h1>
      </div>
      <EditPromptForm
        id={String(prompt._id)}
        name={prompt.name}
        slug={prompt.slug}
        content={prompt.content}
      />
    </main>
  )
}
