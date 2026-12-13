import 'server-only'

import config from '@payload-config'
import { cookies } from 'next/headers'
import { getPayload } from 'payload'

const SESSION_COOKIE = 'app-session'

export function createAppAuth(collection: 'staff') {
  return {
    async login(identifier: string, password: string) {
      const payload = await getPayload({ config })
      const isEmail = identifier.includes('@')
      const result = await payload.login({
        collection,
        data: isEmail
          ? { email: identifier.toLowerCase(), password }
          : { username: identifier, password },
        overrideAccess: false,
      })
      const user = result.user as typeof result.user & { isActive?: boolean }
      if (!result.token || user.isActive === false) return null
      const cookieStore = await cookies()
      cookieStore.set(SESSION_COOKIE, result.token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 60 * 60 * 12,
      })
      return user
    },
    async logout() {
      const cookieStore = await cookies()
      cookieStore.delete(SESSION_COOKIE)
    },
    async currentUser() {
      const token = (await cookies()).get(SESSION_COOKIE)?.value
      if (!token) return null
      const payload = await getPayload({ config })
      const authHeaders = new Headers({ Authorization: `JWT ${token}` })
      const { user } = await payload.auth({ headers: authHeaders })
      if (!user || user.collection !== collection) return null
      return user as typeof user & {
        role?: 'admin' | 'writer'
        name?: string
        canPublishNews?: boolean
        canPublishRealEstate?: boolean
        isActive?: boolean
      }
    },
  }
}

export const staffAuth = createAppAuth('staff')
