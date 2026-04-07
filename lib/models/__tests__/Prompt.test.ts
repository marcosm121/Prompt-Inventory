import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'
import { connectDB } from '../../mongodb'
import Prompt from '../Prompt'

let mongod: MongoMemoryServer

beforeAll(async () => {
  mongod = await MongoMemoryServer.create()
  process.env.MONGODB_URI = mongod.getUri()
  // Reset the global cache so connectDB uses this new in-memory URI
  global._mongooseCache = { conn: null, promise: null }
  await connectDB()
  await mongoose.connection.syncIndexes()
})

afterAll(async () => {
  await mongoose.disconnect()
  await mongod.stop()
})

afterEach(async () => {
  await Prompt.deleteMany({})
})

describe('Prompt model', () => {
  it('creates a prompt with name, slug, and content', async () => {
    const prompt = await Prompt.create({
      name: 'Welcome Email',
      slug: 'welcome-email',
      content: '# Welcome\nHello {{name}}',
    })
    expect(prompt.slug).toBe('welcome-email')
    expect(prompt.name).toBe('Welcome Email')
    expect(prompt.createdAt).toBeInstanceOf(Date)
    expect(prompt.updatedAt).toBeInstanceOf(Date)
  })

  it('rejects duplicate slugs', async () => {
    await Prompt.create({ name: 'A', slug: 'same-slug', content: 'a' })
    await expect(
      Prompt.create({ name: 'B', slug: 'same-slug', content: 'b' })
    ).rejects.toThrow()
  })

  it('requires name', async () => {
    await expect(
      Prompt.create({ slug: 'no-name', content: 'x' })
    ).rejects.toThrow()
  })

  it('requires slug', async () => {
    await expect(
      Prompt.create({ name: 'No Slug', content: 'x' })
    ).rejects.toThrow()
  })

  it('requires content', async () => {
    await expect(
      Prompt.create({ name: 'No Content', slug: 'no-content' })
    ).rejects.toThrow()
  })
})
