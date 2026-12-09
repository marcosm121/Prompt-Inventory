'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { connectDB } from './mongodb'
import Prompt from './models/Prompt'

export async function createPrompt(formData: FormData) {
  const name = (formData.get('name') as string).trim()
  const slug = (formData.get('slug') as string).trim()
  const content = formData.get('content') as string

  await connectDB()
  await Prompt.create({ name, slug, content })
  revalidatePath('/')
  redirect('/?status=created')
}

export async function updatePrompt(id: string, formData: FormData) {
  const name = (formData.get('name') as string).trim()
  const content = formData.get('content') as string

  await connectDB()
  await Prompt.findByIdAndUpdate(id, { name, content })
  revalidatePath('/')
  redirect('/?status=updated')
}

export async function deletePrompt(id: string) {
  await connectDB()
  await Prompt.findByIdAndDelete(id)
  revalidatePath('/')
  redirect('/?status=deleted')
}
