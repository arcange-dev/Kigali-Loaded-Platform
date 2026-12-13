import 'server-only'

import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

export const getPublicArticles = unstable_cache(
  async (limit = 12) => {
    const payload = await getPayload({ config })
    const result = await payload.find({
      collection: 'articles',
      overrideAccess: false,
      where: { _status: { equals: 'published' } },
      sort: '-publishedAt',
      limit,
      depth: 2,
    })
    return result.docs
  },
  ['public-articles'],
  { revalidate: 3600, tags: ['articles'] },
)

export async function getPublicArticle(slug: string) {
  return unstable_cache(
    async () => {
      const payload = await getPayload({ config })
      const result = await payload.find({
        collection: 'articles',
        overrideAccess: false,
        where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
        limit: 1,
        depth: 2,
      })
      return result.docs[0] ?? null
    },
    ['public-article', slug],
    { revalidate: 3600, tags: ['articles', `article:${slug}`] },
  )()
}

export const getPublicProperties = unstable_cache(
  async (limit = 12) => {
    const payload = await getPayload({ config })
    const result = await payload.find({
      collection: 'properties',
      overrideAccess: false,
      where: { _status: { equals: 'published' } },
      sort: '-createdAt',
      limit,
      depth: 2,
    })
    return result.docs
  },
  ['public-properties'],
  { revalidate: 3600, tags: ['properties'] },
)

export async function getPublicProperty(slug: string) {
  return unstable_cache(
    async () => {
      const payload = await getPayload({ config })
      const result = await payload.find({
        collection: 'properties',
        overrideAccess: false,
        where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
        limit: 1,
        depth: 2,
      })
      return result.docs[0] ?? null
    },
    ['public-property', slug],
    { revalidate: 3600, tags: ['properties', `property:${slug}`] },
  )()
}

export const getPublicSettings = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    return payload.findGlobal({ slug: 'site-settings', overrideAccess: false })
  },
  ['public-site-settings'],
  { revalidate: 3600, tags: ['site-settings'] },
)
