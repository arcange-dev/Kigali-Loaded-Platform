'use server'

import config from '@payload-config'
import { staffAuth } from '@/lib/app-auth'
import { getPayload } from 'payload'
import { redirect } from 'next/navigation'

export type ActionState = { success?: string; error?: string }

function text(formData: FormData, name: string, max = 5000) {
  return String(formData.get(name) ?? '').trim().slice(0, max)
}

function slugify(value: string) {
  return value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 100)
}

async function requireStaff() {
  const user = await staffAuth.currentUser()
  if (!user || user.isActive === false) redirect('/login')
  return user
}

export async function logoutAction() {
  await staffAuth.logout()
  redirect('/login')
}

export async function createWriterAction(_state: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireStaff()
  if (user.role !== 'admin') return { error: 'Only administrators can create newsroom accounts.' }
  const name = text(formData, 'name', 100)
  const username = text(formData, 'username', 60).toLowerCase()
  const email = text(formData, 'email', 180).toLowerCase()
  const password = text(formData, 'password', 128)
  if (!name || !username || !email || password.length < 8) return { error: 'Complete every field. Passwords need at least 8 characters.' }
  const payload = await getPayload({ config })
  try {
    await payload.create({
      collection: 'staff',
      overrideAccess: false,
      user,
      data: {
        name, username, email, password, role: 'writer', isActive: true,
        canPublishNews: formData.get('canPublishNews') === 'on',
        canPublishRealEstate: formData.get('canPublishRealEstate') === 'on',
      },
    })
    return { success: `Writer account created for ${name}.` }
  } catch {
    return { error: 'The email or username is already in use, or the account could not be created.' }
  }
}

export async function manageWriterAction(formData: FormData) {
  const user = await requireStaff()
  if (user.role !== 'admin') return
  const id = text(formData, 'id', 80)
  const operation = text(formData, 'operation', 30)
  if (!id || !['active', 'news', 'property'].includes(operation)) return
  const payload = await getPayload({ config })
  const target = await payload.findByID({
    collection: 'staff',
    id,
    overrideAccess: false,
    user,
    depth: 0,
  })
  const data =
    operation === 'active'
      ? { isActive: !target.isActive }
      : operation === 'news'
        ? { canPublishNews: !target.canPublishNews }
        : { canPublishRealEstate: !target.canPublishRealEstate }
  await payload.update({
    collection: 'staff',
    id,
    overrideAccess: false,
    user,
    data,
  })
}

export async function createArticleAction(_state: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireStaff()
  if (user.role !== 'admin' && !user.canPublishNews) return { error: 'Your account does not have news publishing permission.' }
  const title = text(formData, 'title', 180)
  const excerpt = text(formData, 'excerpt', 500)
  const body = text(formData, 'body', 20000)
  const allowedCategories = ['Entertainment', 'Music', 'Artists', 'Film & TV', 'Culture', 'Fashion', 'Lifestyle', 'Sports', 'Events'] as const
  const categoryInput = text(formData, 'category', 30)
  const category = allowedCategories.includes(categoryInput as (typeof allowedCategories)[number]) ? categoryInput as (typeof allowedCategories)[number] : 'Entertainment'
  const languageInput = text(formData, 'language', 2)
  const language = ['en', 'rw', 'fr'].includes(languageInput) ? languageInput as 'en' | 'rw' | 'fr' : 'en'
  if (!title || !excerpt || !body) return { error: 'Title, summary and article body are required.' }
  const payload = await getPayload({ config })
  await payload.create({
    collection: 'articles',
    overrideAccess: false,
    user,
    draft: false,
    data: { title, slug: slugify(title), excerpt, body, category, language, author: user.id, _status: 'published' },
  })
  return { success: 'Article published and available on the public website.' }
}

export async function createPropertyAction(_state: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireStaff()
  if (user.role !== 'admin' && !user.canPublishRealEstate) return { error: 'Your account does not have real-estate permission.' }
  const title = text(formData, 'title', 180)
  const description = text(formData, 'description', 10000)
  const location = text(formData, 'location', 180)
  const propertyType = text(formData, 'propertyType', 80)
  const phone = text(formData, 'phone', 40)
  const price = Number(formData.get('price'))
  const listingInput = text(formData, 'listingType', 20)
  const listingType = (['house-sale', 'house-rent', 'land-sale', 'land-rent'].includes(listingInput) ? listingInput : 'house-sale') as 'house-sale' | 'house-rent' | 'land-sale' | 'land-rent'
  if (!title || !description || !location || !propertyType || !phone || !Number.isFinite(price) || price < 0) return { error: 'Complete all required property fields with a valid price.' }
  const payload = await getPayload({ config })
  await payload.create({
    collection: 'properties',
    overrideAccess: false,
    user,
    draft: false,
    data: {
      title, slug: slugify(title), description, location, propertyType, price, listingType, author: user.id,
      currency: text(formData, 'currency', 3) === 'USD' ? 'USD' : 'RWF',
      bedrooms: Number(formData.get('bedrooms')) || 0,
      bathrooms: Number(formData.get('bathrooms')) || 0,
      size: Number(formData.get('size')) || undefined,
      contact: { name: text(formData, 'contactName', 100), phone, email: text(formData, 'contactEmail', 180) || undefined },
      _status: 'published',
    },
  })
  return { success: 'Property published and available on the public website.' }
}

export async function updateSettingsAction(_state: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireStaff()
  if (user.role !== 'admin') return { error: 'Only administrators can change public contact information.' }
  const payload = await getPayload({ config })
  const phoneNumbers = [
    { label: 'Newsroom', number: text(formData, 'phone1', 40) },
    { label: 'Advertising', number: text(formData, 'phone2', 40) },
  ].filter((item) => item.number)
  const emailAddresses = [
    { label: 'General', email: text(formData, 'email1', 180) },
    { label: 'Editorial', email: text(formData, 'email2', 180) },
  ].filter((item) => item.email)
  const socialLinks = ([
    ['Instagram', 'instagram'], ['Facebook', 'facebook'], ['YouTube', 'youtube'],
    ['TikTok', 'tiktok'], ['X', 'x'], ['WhatsApp', 'whatsapp'],
  ] as const).map(([platform, field]) => ({ platform, url: text(formData, field, 500) })).filter((item) => item.url)
  await payload.updateGlobal({
    slug: 'site-settings',
    overrideAccess: false,
    user,
    data: { phoneNumbers, emailAddresses, socialLinks, officeAddress: text(formData, 'officeAddress', 500) },
  })
  return { success: 'Website contacts and social links updated.' }
}
