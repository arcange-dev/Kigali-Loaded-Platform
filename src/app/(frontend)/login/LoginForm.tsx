'use client'

import { useActionState } from 'react'
import { loginAction, type LoginState } from './actions'

const initialState: LoginState = {}

export default function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, initialState)
  return (
    <form action={action} className="space-y-5">
      <label className="block text-[11px] font-bold tracking-[.14em] text-slate-500 uppercase">
        Staff email
        <input name="email" type="email" autoComplete="email" required className="mt-2 h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm tracking-normal text-slate-950 outline-none focus:border-blue-600" placeholder="name@kigaliloaded.rw" />
      </label>
      <label className="block text-[11px] font-bold tracking-[.14em] text-slate-500 uppercase">
        Password
        <input name="password" type="password" autoComplete="current-password" required className="mt-2 h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm tracking-normal text-slate-950 outline-none focus:border-blue-600" placeholder="••••••••••" />
      </label>
      {state.error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{state.error}</p>}
      <button disabled={pending} className="flex h-12 w-full items-center justify-center rounded-lg bg-[#1263D8] text-sm font-bold text-white transition hover:bg-[#073CA8] disabled:opacity-60">
        {pending ? 'Signing in…' : 'Sign in to newsroom'}
      </button>
    </form>
  )
}
