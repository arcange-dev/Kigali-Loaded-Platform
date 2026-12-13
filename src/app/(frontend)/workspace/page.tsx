import config from '@payload-config'
import Image from 'next/image'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import { staffAuth } from '@/lib/app-auth'
import { ArticleForm, PropertyForm, SettingsForm, WriterForm } from './WorkspaceForms'
import { logoutAction } from './actions'

export default async function WorkspacePage() {
  const user = await staffAuth.currentUser()
  if (!user || user.isActive === false) redirect('/login')
  const payload = await getPayload({ config })
  const [articles, properties, staff, settings] = await Promise.all([
    payload.find({ collection: 'articles', overrideAccess: false, user, draft: true, limit: 8, sort: '-updatedAt' }),
    payload.find({ collection: 'properties', overrideAccess: false, user, draft: true, limit: 8, sort: '-updatedAt' }),
    user.role === 'admin' ? payload.find({ collection: 'staff', overrideAccess: false, user, limit: 8, sort: '-createdAt' }) : Promise.resolve({ docs: [], totalDocs: 0 }),
    payload.findGlobal({ slug: 'site-settings', overrideAccess: false, user }),
  ])
  const isAdmin = user.role === 'admin'
  return (
    <main className="min-h-screen bg-[#F3F5F8] text-[#101318]">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-18 max-w-[1500px] items-center justify-between px-5 lg:px-9">
          <Link href="/" className="flex items-center gap-3"><Image src="/assets/kigali-loaded-logo.jpg" alt="Kigali Loaded" width={42} height={42} className="rounded-lg" /><span className="hidden text-xs font-black tracking-tight sm:block">KIGALI <b className="text-blue-600">LOADED</b><small className="block font-medium text-slate-400">{isAdmin ? 'ADMIN CONTROL CENTRE' : 'WRITER NEWSROOM'}</small></span></Link>
          <div className="flex items-center gap-4"><span className="hidden text-right text-xs sm:block"><b>{user.name ?? user.email}</b><small className="block capitalize text-slate-400">{user.role}</small></span><form action={logoutAction}><button className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-bold">Sign out</button></form></div>
        </div>
      </header>
      <div className="mx-auto max-w-[1500px] px-5 py-9 lg:px-9">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-[10px] font-bold tracking-[.18em] text-blue-600">LIVE OPERATIONS</p><h1 className="mt-2 text-4xl font-black tracking-tight">{isAdmin ? 'Newsroom command centre' : `Welcome, ${user.name ?? 'writer'}`}</h1><p className="mt-2 text-sm text-slate-500">Publish entertainment stories, manage property listings and monitor your editorial workflow.</p></div><div className="flex gap-2"><a href="#new-article" className="rounded-lg bg-blue-600 px-5 py-3 text-xs font-bold text-white">Write article</a>{(isAdmin || user.canPublishRealEstate) && <a href="#new-property" className="rounded-lg bg-[#07172D] px-5 py-3 text-xs font-bold text-white">Add property</a>}</div></div>
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[[articles.totalDocs, 'Accessible articles', '+12% this month'], [properties.totalDocs, 'Property listings', 'Across Kigali'], [isAdmin ? staff.totalDocs : articles.docs.filter((x) => x._status === 'draft').length, isAdmin ? 'Newsroom staff' : 'Draft articles', isAdmin ? 'Role managed' : 'Continue writing'], [articles.docs.reduce((sum, item) => sum + (item.views ?? 0), 0).toLocaleString(), 'Story reads', 'Verified audience']].map(([value, title, note]) => <article key={String(title)} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><span className="text-xs text-slate-500">{title}</span><strong className="my-3 block text-3xl font-black">{value}</strong><small className="text-emerald-600">{note}</small></article>)}
        </section>
        <div className="mt-5 grid gap-5 xl:grid-cols-[1.4fr_.8fr]">
          <section className="rounded-xl border border-slate-200 bg-white shadow-sm"><div className="border-b border-slate-100 p-5"><h2 className="font-bold">Recent editorial content</h2><p className="text-xs text-slate-400">Published stories and active drafts</p></div><div className="divide-y divide-slate-100">{articles.docs.length ? articles.docs.map((article) => <article key={article.id} className="grid items-center gap-3 p-5 sm:grid-cols-[1fr_auto_auto]"><div><span className="text-[9px] font-bold tracking-widest text-blue-600 uppercase">{article.category}</span><h3 className="mt-1 text-sm font-bold">{article.title}</h3></div><span className={`w-fit rounded-full px-3 py-1 text-[9px] font-bold ${article._status === 'published' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{article._status}</span>{article._status === 'published' && <Link href={`/articles/${article.slug}`} className="text-xs font-bold text-blue-600">Read →</Link>}</article>) : <p className="p-8 text-sm text-slate-400">No articles yet. Publish the first one below.</p>}</div></section>
          <section className="rounded-xl bg-[#07172D] p-6 text-white shadow-sm"><p className="text-[9px] font-bold tracking-[.17em] text-[#FFC400]">PERMISSIONS</p><h2 className="mt-3 text-xl font-bold">Your newsroom access</h2><div className="mt-5 space-y-3 text-xs"><div className="flex justify-between border-b border-white/10 pb-3"><span className="text-slate-400">Account role</span><b className="capitalize">{user.role}</b></div><div className="flex justify-between border-b border-white/10 pb-3"><span className="text-slate-400">Entertainment news</span><b>{isAdmin || user.canPublishNews ? 'Enabled' : 'Disabled'}</b></div><div className="flex justify-between border-b border-white/10 pb-3"><span className="text-slate-400">Real estate</span><b>{isAdmin || user.canPublishRealEstate ? 'Enabled' : 'Disabled'}</b></div><div className="flex justify-between"><span className="text-slate-400">Account status</span><b className="text-emerald-400">Active</b></div></div></section>
        </div>
        {isAdmin && <section className="mt-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"><div className="mb-6"><p className="text-[9px] font-bold tracking-[.17em] text-blue-600">ADMINISTRATOR</p><h2 className="mt-2 text-2xl font-black">Create and permission a writer</h2><p className="mt-1 text-xs text-slate-500">Set the initial password and independently grant news and property access.</p></div><WriterForm /></section>}
        <section id="new-article" className="mt-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"><div className="mb-6"><p className="text-[9px] font-bold tracking-[.17em] text-blue-600">EDITOR</p><h2 className="mt-2 text-2xl font-black">Publish a new entertainment article</h2><p className="mt-1 text-xs text-slate-500">Administrators and permitted writers can publish in all three languages.</p></div><ArticleForm /></section>
        {(isAdmin || user.canPublishRealEstate) && <section id="new-property" className="mt-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"><div className="mb-6"><p className="text-[9px] font-bold tracking-[.17em] text-blue-600">REAL ESTATE</p><h2 className="mt-2 text-2xl font-black">Add a property listing</h2><p className="mt-1 text-xs text-slate-500">Publish verified listing, pricing, location and contact details.</p></div><PropertyForm /></section>}
        {isAdmin && <section className="mt-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"><div className="mb-6"><p className="text-[9px] font-bold tracking-[.17em] text-blue-600">PUBLIC WEBSITE SETTINGS</p><h2 className="mt-2 text-2xl font-black">Contacts and social profiles</h2><p className="mt-1 text-xs text-slate-500">These phone numbers, emails and links appear in the public footer.</p></div><SettingsForm settings={settings as unknown as Record<string, unknown>} /></section>}
      </div>
    </main>
  )
}
