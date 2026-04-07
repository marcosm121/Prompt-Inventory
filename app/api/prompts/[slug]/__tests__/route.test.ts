import { GET } from '../route'
import { NextRequest } from 'next/server'

jest.mock('@/lib/mongodb', () => ({ connectDB: jest.fn().mockResolvedValue(undefined) }))
jest.mock('@/lib/models/Prompt', () => ({
  __esModule: true,
  default: { findOne: jest.fn() },
}))

import Prompt from '@/lib/models/Prompt'

const VALID_KEY = 'test-api-key'

beforeAll(() => {
  process.env.API_KEY = VALID_KEY
})

function req(slug: string, apiKey?: string) {
  return new NextRequest(`http://localhost/api/prompts/${slug}`, {
    headers: apiKey ? { 'x-api-key': apiKey } : {},
  })
}

describe('GET /api/prompts/[slug]', () => {
  it('returns 401 when API key header is missing', async () => {
    const res = await GET(req('test'), { params: { slug: 'test' } })
    expect(res.status).toBe(401)
  })

  it('returns 401 when API key is incorrect', async () => {
    const res = await GET(req('test', 'wrong-key'), { params: { slug: 'test' } })
    expect(res.status).toBe(401)
  })

  it('returns 404 when slug does not exist', async () => {
    ;(Prompt.findOne as jest.Mock).mockResolvedValueOnce(null)
    const res = await GET(req('missing', VALID_KEY), { params: { slug: 'missing' } })
    expect(res.status).toBe(404)
  })

  it('returns 200 with plain text markdown content', async () => {
    ;(Prompt.findOne as jest.Mock).mockResolvedValueOnce({
      content: '# Hello\nThis is the prompt.',
    })
    const res = await GET(req('my-prompt', VALID_KEY), { params: { slug: 'my-prompt' } })
    expect(res.status).toBe(200)
    expect(await res.text()).toBe('# Hello\nThis is the prompt.')
    expect(res.headers.get('content-type')).toContain('text/plain')
  })
})
