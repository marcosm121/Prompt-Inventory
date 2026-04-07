import Link from 'next/link'
import NewPromptForm from './NewPromptForm'

export default function NewPromptPage() {
  return (
    <main className="max-w-3xl mx-auto p-8">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/" className="text-sm text-gray-500 hover:text-black">
          ← Back
        </Link>
        <h1 className="text-2xl font-bold">New Prompt</h1>
      </div>
      <NewPromptForm />
    </main>
  )
}
