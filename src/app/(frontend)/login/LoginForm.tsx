'use client'

import { useActionState } from 'react'
import { loginAction, type LoginState } from './actions'
import { LocalizedText } from '@/components/LocaleProvider'

const initialState: LoginState = {}

export default function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, initialState)
  return (
    <form action={action} className="space-y-5">
      <label className="block text-[11px] font-bold tracking-[.14em] text-slate-500 uppercase">
        <LocalizedText en="Username or email" rw="Izina ukoresha cyangwa imeyili" fr="Nom d’utilisateur ou e-mail" />
        <input name="identifier" type="text" autoComplete="username" required className="mt-2 h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm tracking-normal text-slate-950 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100" placeholder="Your username or email" />
      </label>
      <label className="block text-[11px] font-bold tracking-[.14em] text-slate-500 uppercase">
        <LocalizedText en="Password" rw="Ijambo ry’ibanga" fr="Mot de passe" />
        <input name="password" type="password" autoComplete="current-password" required className="mt-2 h-12 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm tracking-normal text-slate-950 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100" placeholder="••••••••••" />
      </label>
      {state.error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{state.error}</p>}
      <button disabled={pending} className="flex h-12 w-full items-center justify-center rounded-lg bg-[#1263D8] text-sm font-bold text-white transition hover:bg-[#073CA8] disabled:opacity-60">
        {pending ? <LocalizedText en="Signing in…" rw="Kwinjira…" fr="Connexion…" /> : <LocalizedText en="Sign in to newsroom" rw="Injira mu cyumba cy’amakuru" fr="Accéder à la rédaction" />}
      </button>
    </form>
  )
}
