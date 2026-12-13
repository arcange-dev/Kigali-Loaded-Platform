import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ShareButton from '@/components/ShareButton'
import { getPublicArticle, getPublicArticles } from '@/lib/content'
import { LanguageSwitcher, LocalizedText } from '@/components/LocaleProvider'

export async function generateStaticParams() {
  const articles = await getPublicArticles(100)
  return articles.map((article) => ({ slug: article.slug }))
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = await getPublicArticle(slug)
  if (!article) notFound()
  const author = typeof article.author === 'object' ? article.author : null
  return <main className="min-h-screen bg-white text-[#101318]"><header className="bg-[#07172D] px-5 py-6 text-white"><div className="mx-auto flex max-w-6xl items-center justify-between"><Link href="/" className="flex items-center gap-3 font-black"><Image src="/assets/kigali-loaded-logo.jpg" alt="Kigali Loaded" width={44} height={44} className="rounded-lg" />KIGALI LOADED</Link><div className="flex items-center gap-4"><LanguageSwitcher /><Link href="/articles" className="text-xs font-bold"><LocalizedText en="All entertainment" rw="Imyidagaduro yose" fr="Tout le divertissement" /></Link></div></div></header><article className="page-reveal"><div className="mx-auto max-w-4xl px-5 pb-10 pt-16"><span className="text-[10px] font-bold tracking-[.18em] text-blue-600 uppercase">{article.category}</span><h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">{article.title}</h1>{article.subtitle && <p className="mt-5 text-xl leading-8 text-slate-500">{article.subtitle}</p>}<div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-y border-slate-200 py-5 text-xs text-slate-500"><span><LocalizedText en="By" rw="Byanditswe na" fr="Par" /> <b className="text-slate-900">{author?.name ?? 'Kigali Loaded Desk'}</b> · {article.publishedAt ? new Date(article.publishedAt).toLocaleDateString('en-GB', { dateStyle: 'long' }) : 'Recently published'} · 5 min</span><ShareButton title={article.title} /></div></div><div className="relative mx-auto h-[55vw] max-h-[650px] min-h-[340px] max-w-6xl"><Image src="/assets/kigali-convention-hero.png" alt={article.title} fill priority className="object-cover" /></div><div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 lg:grid-cols-[1fr_280px]"><div className="max-w-3xl"><p className="mb-8 text-xl font-medium leading-8 text-slate-700">{article.excerpt}</p>{String(article.body).split('\\n').filter(Boolean).map((paragraph, index) => <p key={index} className="mb-6 text-[17px] leading-8 text-slate-700">{paragraph}</p>)}</div><aside className="h-fit border-t-4 border-[#FFC400] bg-[#07172D] p-6 text-white"><p className="text-[9px] font-bold tracking-widest text-[#FFC400]">KIGALI LOADED</p><h2 className="mt-3 text-2xl font-bold"><LocalizedText en="Stay in the culture." rw="Guma mu muco." fr="Restez au cœur de la culture." /></h2><p className="mt-3 text-xs leading-6 text-slate-300"><LocalizedText en="Music, film, artists and entertainment from Rwanda and beyond." rw="Umuziki, filime, abahanzi n’imyidagaduro byo mu Rwanda no hanze." fr="Musique, cinéma, artistes et divertissement du Rwanda et d’ailleurs." /></p><Link href="/articles" className="mt-5 inline-block text-xs font-bold text-[#FFC400]"><LocalizedText en="Read more stories →" rw="Soma izindi nkuru →" fr="Lire plus d’articles →" /></Link></aside></div></article></main>
}
