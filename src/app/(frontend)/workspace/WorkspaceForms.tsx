'use client'

import { useActionState } from 'react'
import {
  createArticleAction,
  createPropertyAction,
  createWriterAction,
  updateSettingsAction,
  type ActionState,
} from './actions'

const initial: ActionState = {}

function Result({ state }: { state: ActionState }) {
  if (!state.success && !state.error) return null
  return <p className={`rounded-lg px-4 py-3 text-xs ${state.error ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>{state.error ?? state.success}</p>
}

const input = 'h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-600'
const label = 'block text-[10px] font-bold tracking-[.1em] text-slate-500 uppercase'

export function WriterForm() {
  const [state, action, pending] = useActionState(createWriterAction, initial)
  return <form action={action} className="space-y-4"><Result state={state} /><div className="grid gap-4 sm:grid-cols-2"><label className={label}>Full name<input className={input} name="name" required /></label><label className={label}>Username<input className={input} name="username" required /></label><label className={label}>Email<input className={input} name="email" type="email" required /></label><label className={label}>Initial password<input className={input} name="password" type="password" minLength={8} required /></label></div><div className="flex flex-wrap gap-5 rounded-lg bg-slate-50 p-4 text-xs"><label><input name="canPublishNews" type="checkbox" defaultChecked /> <b>Publish entertainment news</b></label><label><input name="canPublishRealEstate" type="checkbox" /> <b>Publish real estate</b></label></div><button disabled={pending} className="rounded-lg bg-blue-600 px-5 py-3 text-xs font-bold text-white">{pending ? 'Creating…' : 'Create writer account'}</button></form>
}

export function ArticleForm() {
  const [state, action, pending] = useActionState(createArticleAction, initial)
  return <form action={action} className="space-y-4"><Result state={state} /><label className={label}>Headline<input className={input} name="title" required /></label><div className="grid gap-4 sm:grid-cols-2"><label className={label}>Category<select className={input} name="category">{['Entertainment','Music','Artists','Film & TV','Culture','Fashion','Lifestyle','Sports','Events'].map((x) => <option key={x}>{x}</option>)}</select></label><label className={label}>Language<select className={input} name="language"><option value="en">English</option><option value="rw">Kinyarwanda</option><option value="fr">Français</option></select></label></div><label className={label}>Short summary<textarea className="mt-2 min-h-20 w-full rounded-lg border border-slate-200 p-3 text-sm" name="excerpt" required /></label><label className={label}>Article body<textarea className="mt-2 min-h-52 w-full rounded-lg border border-slate-200 p-3 text-sm leading-6" name="body" required /></label><button disabled={pending} className="rounded-lg bg-blue-600 px-5 py-3 text-xs font-bold text-white">{pending ? 'Publishing…' : 'Publish article'}</button></form>
}

export function PropertyForm() {
  const [state, action, pending] = useActionState(createPropertyAction, initial)
  return <form action={action} className="space-y-4"><Result state={state} /><label className={label}>Property title<input className={input} name="title" required /></label><div className="grid gap-4 sm:grid-cols-3"><label className={label}>Listing type<select className={input} name="listingType"><option value="house-sale">House for sale</option><option value="house-rent">House for rent</option><option value="land-sale">Land for sale</option><option value="land-rent">Land for rent</option></select></label><label className={label}>Property type<input className={input} name="propertyType" placeholder="Villa, apartment, land…" required /></label><label className={label}>Location<input className={input} name="location" placeholder="Nyarutarama, Gasabo" required /></label><label className={label}>Price<input className={input} name="price" type="number" min="0" required /></label><label className={label}>Currency<select className={input} name="currency"><option>RWF</option><option>USD</option></select></label><label className={label}>Size m²<input className={input} name="size" type="number" min="0" /></label><label className={label}>Bedrooms<input className={input} name="bedrooms" type="number" min="0" /></label><label className={label}>Bathrooms<input className={input} name="bathrooms" type="number" min="0" /></label><label className={label}>Contact name<input className={input} name="contactName" /></label><label className={label}>Contact phone<input className={input} name="phone" required /></label><label className={label}>Contact email<input className={input} name="contactEmail" type="email" /></label></div><label className={label}>Description<textarea className="mt-2 min-h-36 w-full rounded-lg border border-slate-200 p-3 text-sm" name="description" required /></label><button disabled={pending} className="rounded-lg bg-blue-600 px-5 py-3 text-xs font-bold text-white">{pending ? 'Publishing…' : 'Publish property'}</button></form>
}

export function SettingsForm({ settings }: { settings: Record<string, unknown> }) {
  const [state, action, pending] = useActionState(updateSettingsAction, initial)
  const phones = (settings.phoneNumbers as Array<{ number?: string }> | undefined) ?? []
  const emails = (settings.emailAddresses as Array<{ email?: string }> | undefined) ?? []
  const socials = (settings.socialLinks as Array<{ platform?: string; url?: string }> | undefined) ?? []
  const social = (platform: string) => socials.find((item) => item.platform === platform)?.url ?? ''
  return <form action={action} className="space-y-4"><Result state={state} /><div className="grid gap-4 sm:grid-cols-2"><label className={label}>Newsroom phone<input className={input} name="phone1" defaultValue={phones[0]?.number} /></label><label className={label}>Advertising phone<input className={input} name="phone2" defaultValue={phones[1]?.number} /></label><label className={label}>General email<input className={input} name="email1" type="email" defaultValue={emails[0]?.email} /></label><label className={label}>Editorial email<input className={input} name="email2" type="email" defaultValue={emails[1]?.email} /></label>{[['Instagram','instagram'],['Facebook','facebook'],['YouTube','youtube'],['TikTok','tiktok'],['X','x'],['WhatsApp','whatsapp']].map(([platform, name]) => <label className={label} key={platform}>{platform} URL<input className={input} name={name} type="url" defaultValue={social(platform)} placeholder={`https://${name}.com/kigaliloaded`} /></label>)}</div><label className={label}>Office address<textarea className="mt-2 min-h-20 w-full rounded-lg border border-slate-200 p-3 text-sm" name="officeAddress" defaultValue={String(settings.officeAddress ?? '')} /></label><div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-500"><b className="text-slate-800">Protected developer credit</b><br />Developed by Mukamyi Izere Arcange</div><button disabled={pending} className="rounded-lg bg-blue-600 px-5 py-3 text-xs font-bold text-white">{pending ? 'Saving…' : 'Save public contact settings'}</button></form>
}
