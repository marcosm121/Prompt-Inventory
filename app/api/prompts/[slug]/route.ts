import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Prompt from '@/lib/models/Prompt'

export async function GET(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  const apiKey = req.headers.get('x-api-key')
  if (!apiKey || apiKey !== process.env.API_KEY) {
    return new NextResponse('Unauthorized', { status: 401 })
  }

  await connectDB()
  const prompt = await Prompt.findOne({ slug: params.slug })

  if (!prompt) {
    return new NextResponse('Not found', { status: 404 })
  }

  return new NextResponse(prompt.content as string, {
    status: 200,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
