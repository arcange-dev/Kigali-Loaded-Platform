'use server'

import { staffAuth } from '@/lib/app-auth'
import { redirect } from 'next/navigation'

export type LoginState = { error?: string }

export async function loginAction(_state: LoginState, formData: FormData): Promise<LoginState> {
  const identifier = String(formData.get('identifier') ?? '').trim()
  const password = String(formData.get('password') ?? '')
  if (!identifier || !password) return { error: 'Enter your username or email and password.' }
  try {
    const user = await staffAuth.login(identifier, password)
    if (!user) return { error: 'This account is unavailable or deactivated.' }
  } catch {
    return { error: 'The username, email or password is incorrect.' }
  }
  redirect('/workspace')
}
