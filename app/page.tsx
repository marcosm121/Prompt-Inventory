import Link from 'next/link'
import { connectDB } from '@/lib/mongodb'
import Prompt from '@/lib/models/Prompt'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  await connectDB()
  const prompts = await Prompt.find().sort({ updatedAt: -1 }).lean()

  return (
    <main className="max-w-3xl mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Prompt Inventory</h1>
        <Link
          href="/prompts/new"
          className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 text-sm"
        >
          New Prompt
        </Link>
      </div>

      {prompts.length === 0 ? (
        <p className="text-gray-500">No prompts yet. Create one to get started.</p>
      ) : (
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="pb-2 font-medium">Name</th>
              <th className="pb-2 font-medium">Slug</th>
              <th className="pb-2 font-medium">Updated</th>
              <th className="pb-2"></th>
            </tr>
          </thead>
          <tbody>
            {prompts.map((p) => (
              <tr key={String(p._id)} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3">{p.name}</td>
                <td className="py-3 font-mono text-gray-500">{p.slug}</td>
                <td className="py-3 text-gray-400">
                  {new Date(p.updatedAt).toLocaleDateString()}
                </td>
                <td className="py-3">
                  <Link
                    href={`/prompts/${String(p._id)}`}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </Link>
                </td>
          </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  )
}
