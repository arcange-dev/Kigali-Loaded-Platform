import type { CollectionConfig } from 'payload'
import {
  canCreateProperty,
  getStaff,
  ownContentOrAdmin,
  publicOrOwnedByStaff,
} from '@/access/staff'
import { contentRevalidationHooks } from '@/hooks/revalidateContent'

export const Properties: CollectionConfig = {
  slug: 'properties',
  admin: {
    useAsTitle: 'title',
    group: 'Real Estate',
    defaultColumns: ['title', 'listingType', 'price', 'location', '_status'],
    listSearchableFields: ['title', 'location', 'propertyType'],
  },
  access: {
    create: canCreateProperty,
    read: publicOrOwnedByStaff,
    update: ownContentOrAdmin,
    delete: ownContentOrAdmin,
  },
  hooks: {
    beforeChange: [
      ({ data, req, operation }) => {
        const staff = getStaff(req.user)
        if (operation === 'create' && staff) data.author = staff.id
        return data
      },
    ],
    ...contentRevalidationHooks('property'),
  },
  versions: { drafts: { autosave: true, schedulePublish: true }, maxPerDoc: 40 },
  defaultSort: '-createdAt',
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    { name: 'slug', type: 'slug', useAsSlug: 'title' },
    { name: 'description', type: 'textarea', localized: true, required: true },
    {
      name: 'listingType',
      type: 'select',
      required: true,
      options: [
        { label: 'House for sale', value: 'house-sale' },
        { label: 'House for rent', value: 'house-rent' },
        { label: 'Land for sale', value: 'land-sale' },
        { label: 'Land for rent', value: 'land-rent' },
      ],
      admin: { position: 'sidebar' },
    },
    { name: 'propertyType', type: 'text', required: true },
    { name: 'price', type: 'number', required: true, min: 0 },
    { name: 'currency', type: 'select', defaultValue: 'RWF', options: ['RWF', 'USD'], admin: { position: 'sidebar' } },
    { name: 'location', type: 'text', required: true },
    { name: 'district', type: 'select', options: ['Gasabo', 'Kicukiro', 'Nyarugenge', 'Other'] },
    { name: 'size', type: 'number', admin: { description: 'Property size in square metres' } },
    { name: 'bedrooms', type: 'number', min: 0 },
    { name: 'bathrooms', type: 'number', min: 0 },
    {
      name: 'amenities',
      type: 'array',
      fields: [{ name: 'name', type: 'text', required: true }],
    },
    { name: 'images', type: 'upload', relationTo: 'media', hasMany: true, maxRows: 50 },
    {
      name: 'contact',
      type: 'group',
      fields: [
        { name: 'name', type: 'text' },
        { name: 'phone', type: 'text', required: true },
        { name: 'email', type: 'email' },
      ],
    },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    { name: 'author', type: 'relationship', relationTo: 'staff', required: true, admin: { position: 'sidebar', readOnly: true } },
  ],
}
