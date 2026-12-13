import { revalidateTag } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

export function contentRevalidationHooks(prefix: 'article' | 'property') {
  const listTag = prefix === 'article' ? 'articles' : 'properties'

  const afterChange: CollectionAfterChangeHook = ({ doc, previousDoc, req }) => {
    if (!req.context.disableRevalidate) {
      revalidateTag(listTag, 'max')
      if (previousDoc?.slug) revalidateTag(`${prefix}:${previousDoc.slug}`, 'max')
      if (doc?.slug) revalidateTag(`${prefix}:${doc.slug}`, 'max')
    }
    return doc
  }

  const afterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
    if (!req.context.disableRevalidate) {
      revalidateTag(listTag, 'max')
      if (doc?.slug) revalidateTag(`${prefix}:${doc.slug}`, 'max')
    }
    return doc
  }

  return { afterChange: [afterChange], afterDelete: [afterDelete] }
}
