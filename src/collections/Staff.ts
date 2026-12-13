import type { CollectionConfig } from 'payload'
import { adminStaffOnly, staffSelfOrAdmin } from '@/access/staff'

export const Staff: CollectionConfig = {
  slug: 'staff',
  labels: { singular: 'Newsroom staff member', plural: 'Newsroom staff' },
  admin: {
    useAsTitle: 'name',
    group: 'Newsroom',
    defaultColumns: ['name', 'email', 'role', 'isActive'],
  },
  auth: {
    tokenExpiration: 60 * 60 * 12,
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
    loginWithUsername: {
      allowEmailLogin: true,
      requireEmail: true,
      requireUsername: true,
    },
  },
  access: {
    create: adminStaffOnly,
    read: staffSelfOrAdmin,
    update: staffSelfOrAdmin,
    delete: adminStaffOnly,
    admin: () => false,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'writer',
      saveToJWT: true,
      options: [
        { label: 'Administrator', value: 'admin' },
        { label: 'Writer', value: 'writer' },
      ],
      access: { update: ({ req }) => (req.user as { role?: string } | null)?.role === 'admin' },
    },
    { name: 'isActive', type: 'checkbox', defaultValue: true, saveToJWT: true },
    { name: 'canPublishNews', type: 'checkbox', defaultValue: true, saveToJWT: true },
    { name: 'canPublishRealEstate', type: 'checkbox', defaultValue: false, saveToJWT: true },
    { name: 'bio', type: 'textarea' },
    { name: 'profileImage', type: 'upload', relationTo: 'media' },
    { name: 'lastLoginAt', type: 'date', admin: { readOnly: true } },
  ],
  timestamps: true,
  versions: true,
}
