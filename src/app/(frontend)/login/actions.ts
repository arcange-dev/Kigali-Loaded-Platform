'use server'

import { staffAuth } from '@/lib/app-auth'
import { redirect } from 'next/navigation'

export type LoginState = { error?: string }

export async function loginAction(_state: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const password = String(formData.get('password') ?? '')
  if (!email || !password) return { error: 'Enter your email and password.' }
  try {
    const user = await staffAuth.login(email, password)
    if (!user) return { error: 'This account is unavailable or deactivated.' }
  } catch {
    return { error: 'The email or password is incorrect.' }
  }
  redirect('/workspace')
}
