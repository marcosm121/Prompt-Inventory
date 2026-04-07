import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IPrompt extends Document {
  name: string
  slug: string
  content: string
  createdAt: Date
  updatedAt: Date
}

const PromptSchema = new Schema<IPrompt>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    content: { type: String, required: true },
  },
  { timestamps: true }
)

const Prompt: Model<IPrompt> =
  mongoose.models.Prompt ?? mongoose.model<IPrompt>('Prompt', PromptSchema)

export default Prompt
