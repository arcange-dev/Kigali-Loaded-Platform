import type { CollectionConfig } from 'payload'
import {
  canCreateNews,
  getStaff,
  ownContentOrAdmin,
  publicOrOwnedByStaff,
} from '@/access/staff'
import { contentRevalidationHooks } from '@/hooks/revalidateContent'

export const Articles: CollectionConfig = {
  slug: 'articles',
  labels: { singular: 'Entertainment article', plural: 'Entertainment articles' },
  admin: {
    useAsTitle: 'title',
    group: 'Editorial',
    defaultColumns: ['title', 'category', 'author', '_status', 'publishedAt'],
    listSearchableFields: ['title', 'subtitle', 'excerpt'],
  },
  access: {
    create: canCreateNews,
    read: publicOrOwnedByStaff,
    update: ownContentOrAdmin,
    delete: ownContentOrAdmin,
  },
  hooks: {
    beforeChange: [
      ({ data, req, operation, originalDoc }) => {
        const staff = getStaff(req.user)
        if (operation === 'create' && staff) data.author = staff.id
        if (data._status === 'published' && !data.publishedAt && !originalDoc?.publishedAt) {
          data.publishedAt = new Date().toISOString()
        }
        return data
      },
    ],
    ...contentRevalidationHooks('article'),
  },
  versions: { drafts: { autosave: true, schedulePublish: true }, maxPerDoc: 50 },
  defaultSort: '-publishedAt',
  fields: [
    { name: 'title', type: 'text', required: true, localized: true, index: true },
    { name: 'slug', type: 'slug', useAsSlug: 'title' },
    { name: 'subtitle', type: 'text', localized: true },
    { name: 'excerpt', type: 'textarea', localized: true, required: true },
    { name: 'body', type: 'textarea', localized: true, required: true },
    {
      name: 'category',
      type: 'select',
      required: true,
      admin: { position: 'sidebar' },
      options: ['Entertainment', 'Music', 'Artists', 'Film & TV', 'Culture', 'Fashion', 'Lifestyle', 'Sports', 'Events'],
    },
    {
      name: 'language',
      type: 'select',
      defaultValue: 'en',
      admin: { position: 'sidebar' },
      options: [
        { label: 'English', value: 'en' },
        { label: 'Kinyarwanda', value: 'rw' },
        { label: 'French', value: 'fr' },
      ],
    },
    { name: 'author', type: 'relationship', relationTo: 'staff', required: true, admin: { position: 'sidebar', readOnly: true } },
    { name: 'featuredImage', type: 'upload', relationTo: 'media' },
    { name: 'gallery', type: 'upload', relationTo: 'media', hasMany: true, maxRows: 50 },
    { name: 'tags', type: 'text', hasMany: true },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'views', type: 'number', defaultValue: 0, admin: { readOnly: true } },
    { name: 'imageCaption', type: 'text', localized: true },
    { name: 'imageCredit', type: 'text' },
  ],
}
