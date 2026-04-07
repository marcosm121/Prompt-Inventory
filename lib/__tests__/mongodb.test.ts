import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'
import { connectDB } from '../mongodb'

let mongod: MongoMemoryServer

beforeAll(async () => {
  mongod = await MongoMemoryServer.create()
  process.env.MONGODB_URI = mongod.getUri()
})

afterAll(async () => {
  await mongoose.disconnect()
  await mongod.stop()
})

describe('connectDB', () => {
  it('connects to MongoDB and returns a connected state', async () => {
    await connectDB()
    expect(mongoose.connection.readyState).toBe(1)
  })

  it('returns the same connection on subsequent calls', async () => {
    const first = await connectDB()
    const second = await connectDB()
    expect(first).toBe(second)
  })
})
