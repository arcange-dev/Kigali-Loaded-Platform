import type { GlobalConfig } from 'payload'
import { getStaff } from '@/access/staff'
import { revalidateTag } from 'next/cache'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Website contacts & social links',
  admin: { group: 'Website settings' },
  access: {
    read: () => true,
    update: ({ req }) => getStaff(req.user)?.role === 'admin',
  },
  hooks: {
    afterChange: [
      ({ doc, req }) => {
        if (!req.context.disableRevalidate) revalidateTag('site-settings', 'max')
        return doc
      },
    ],
  },
  fields: [
    { name: 'companyName', type: 'text', defaultValue: 'Kigali Loaded' },
    { name: 'slogan', type: 'text', localized: true, defaultValue: 'Kigali. Rwanda. Africa. The World.' },
    {
      name: 'phoneNumbers',
      type: 'array',
      maxRows: 6,
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'number', type: 'text', required: true },
      ],
    },
    {
      name: 'emailAddresses',
      type: 'array',
      maxRows: 6,
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'email', type: 'email', required: true },
      ],
    },
    {
      name: 'socialLinks',
      type: 'array',
      maxRows: 12,
      fields: [
        {
          name: 'platform',
          type: 'select',
          required: true,
          options: ['Instagram', 'Facebook', 'YouTube', 'TikTok', 'X', 'LinkedIn', 'WhatsApp'],
        },
        { name: 'url', type: 'text', required: true },
        { name: 'handle', type: 'text' },
      ],
    },
    { name: 'officeAddress', type: 'textarea' },
    { name: 'copyright', type: 'text', defaultValue: '© 2025 Kigali Loaded. All rights reserved.' },
    {
      name: 'developerCredit',
      type: 'text',
      defaultValue: 'Developed by Mukamyi Izere Arcange',
      admin: { readOnly: true },
      access: { update: () => false },
    },
  ],
}
