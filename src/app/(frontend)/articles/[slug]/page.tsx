import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import type { Media } from '@/payload-types'
import ShareButton from '@/components/ShareButton'
import { getPublicArticle, getPublicArticles } from '@/lib/content'
import { LanguageSwitcher, LocalizedText } from '@/components/LocaleProvider'
import BackButton from '@/components/BackButton'

type ArticlePageProps = { params: Promise<{ slug: string }> }

function asMedia(value: string | Media | null | undefined) {
  return typeof value === 'object' && value?.url ? value : null
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const article = await getPublicArticle(slug)
  if (!article) return {}
  const image = asMedia(article.featuredImage)
  return {
    title: `${article.title} | Kigali Loaded`,
    description: article.excerpt,
    keywords: article.tags ?? undefined,
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.excerpt,
      publishedTime: article.publishedAt ?? undefined,
      images: image?.url ? [{ url: image.url, width: image.width ?? 1200, height: image.height ?? 630, alt: image.alt }] : ['/assets/kigali-convention-hero.png'],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
      images: [image?.url ?? '/assets/kigali-convention-hero.png'],
    },
  }
}

export async function generateStaticParams() {
  const articles = await getPublicArticles(100)
  return articles.map((article) => ({ slug: article.slug }))
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const [article, allArticles] = await Promise.all([getPublicArticle(slug), getPublicArticles(12)])
  if (!article) notFound()
  const author = typeof article.author === 'object' ? article.author : null
  const featuredImage = asMedia(article.featuredImage)
  const gallery = (article.gallery ?? []).map(asMedia).filter((media): media is Media => Boolean(media))
  const profileImage = asMedia(author?.profileImage)
  const paragraphs = String(article.body).split(/\n+/).map((paragraph) => paragraph.trim()).filter(Boolean)
  const readMinutes = Math.max(1, Math.ceil(`${article.excerpt} ${article.body}`.split(/\s+/).length / 210))
  const related = allArticles.filter((item) => item.slug !== article.slug).slice(0, 3)
  const date = article.publishedAt ? new Date(article.publishedAt).toLocaleDateString('en-GB', { dateStyle: 'long' }) : new Date(article.createdAt).toLocaleDateString('en-GB', { dateStyle: 'long' })

  return (
    <main className="min-h-screen bg-white text-[#101318]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#07172D]/95 px-5 py-4 text-white backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="flex items-center gap-3"><BackButton fallbackHref="/articles" /><Link href="/" className="hidden items-center gap-3 font-black sm:flex"><Image src="/assets/kigali-loaded-logo.jpg" alt="Kigali Loaded" width={44} height={44} className="rounded-lg" />KIGALI LOADED</Link></div>
          <div className="flex items-center gap-4"><LanguageSwitcher /><Link href="/articles" className="text-xs font-bold"><LocalizedText en="All entertainment" rw="Imyidagaduro yose" fr="Tout le divertissement" /></Link></div>
        </div>
      </header>

      <article className="page-reveal">
        <div className="mx-auto max-w-4xl px-5 pb-10 pt-14 md:pt-20">
          <div className="flex flex-wrap items-center gap-3 text-[10px] font-extrabold tracking-[.16em] uppercase">
            <Link href="/articles" className="text-blue-600">{article.category}</Link>
            <span className="h-1 w-1 rounded-full bg-[#FFC400]" />
            <span className="text-slate-400">{article.language?.toUpperCase() ?? 'EN'}</span>
            {article.featured && <span className="rounded-full bg-amber-50 px-3 py-1 text-amber-700"><LocalizedText en="Featured" rw="Inkuru yihariye" fr="À la une" /></span>}
          </div>
          <h1 className="mt-5 text-4xl font-black leading-[1.04] tracking-[-.045em] md:text-6xl lg:text-7xl">{article.title}</h1>
          {article.subtitle && <p className="mt-6 max-w-3xl text-xl leading-8 text-slate-500 md:text-2xl">{article.subtitle}</p>}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-y border-slate-200 py-5">
            <div className="flex items-center gap-3">
              {profileImage?.url ? <Image src={profileImage.url} alt={profileImage.alt || author?.name || 'Author'} width={44} height={44} className="h-11 w-11 rounded-full object-cover" /> : <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#07172D] text-sm font-black text-[#FFC400]">{(author?.name ?? 'KL').split(' ').map((part) => part[0]).slice(0, 2).join('')}</span>}
              <div className="text-xs"><b className="block text-slate-900">{author?.name ?? 'Kigali Loaded Desk'}</b><span className="mt-1 block text-slate-500">{date} · {readMinutes} min read · {(article.views ?? 0).toLocaleString()} views</span></div>
            </div>
            <ShareButton title={article.title} />
          </div>
        </div>

        <figure className="mx-auto max-w-6xl px-0 md:px-5">
          <div className="relative h-[58vw] min-h-[340px] max-h-[680px] overflow-hidden md:rounded-2xl">
            <Image src={featuredImage?.url ?? '/assets/kigali-convention-hero.png'} alt={featuredImage?.alt || article.title} fill priority sizes="(max-width: 1200px) 100vw, 1152px" className="object-cover" />
          </div>
          {(article.imageCaption || article.imageCredit) && <figcaption className="flex flex-wrap justify-between gap-2 px-5 py-3 text-[11px] text-slate-500 md:px-0"><span>{article.imageCaption}</span>{article.imageCredit && <span>Photo: {article.imageCredit}</span>}</figcaption>}
        </figure>

        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="max-w-3xl">
            <p className="mb-9 border-l-4 border-[#FFC400] pl-6 text-xl font-semibold leading-9 text-slate-800">{article.excerpt}</p>
            <div className="article-prose">
              {paragraphs.map((paragraph, index) => <p key={`${index}-${paragraph.slice(0, 20)}`} className={index === 0 ? 'first-paragraph' : ''}>{paragraph}</p>)}
            </div>

            {gallery.length > 0 && (
              <section className="mt-12 border-t border-slate-200 pt-10">
                <p className="mb-5 text-[10px] font-extrabold tracking-[.18em] text-blue-600 uppercase"><LocalizedText en="Photo gallery" rw="Amafoto" fr="Galerie photos" /></p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {gallery.map((media, index) => <figure key={media.id} className={index === 0 && gallery.length % 2 === 1 ? 'sm:col-span-2' : ''}><div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100"><Image src={media.url!} alt={media.alt || `${article.title} photo ${index + 1}`} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover transition duration-500 hover:scale-[1.02]" /></div>{media.alt && <figcaption className="mt-2 text-[11px] text-slate-500">{media.alt}</figcaption>}</figure>)}
                </div>
              </section>
            )}

            {(article.tags?.length ?? 0) > 0 && <div className="mt-10 flex flex-wrap gap-2 border-t border-slate-200 pt-7">{article.tags?.map((tag) => <span key={tag} className="rounded-full bg-slate-100 px-4 py-2 text-xs font-bold text-slate-600">#{tag}</span>)}</div>}
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:h-fit">
            <div className="border-t-4 border-[#FFC400] bg-[#07172D] p-6 text-white">
              <p className="text-[9px] font-bold tracking-widest text-[#FFC400]">KIGALI LOADED</p>
              <h2 className="mt-3 text-2xl font-bold"><LocalizedText en="Stay in the culture." rw="Guma mu muco." fr="Restez au cœur de la culture." /></h2>
              <p className="mt-3 text-xs leading-6 text-slate-300"><LocalizedText en="Music, film, artists and entertainment from Rwanda and beyond." rw="Umuziki, filime, abahanzi n’imyidagaduro byo mu Rwanda no hanze." fr="Musique, cinéma, artistes et divertissement du Rwanda et d’ailleurs." /></p>
            </div>
            {author?.bio && <div className="rounded-xl border border-slate-200 p-6"><p className="text-[9px] font-bold tracking-widest text-blue-600 uppercase"><LocalizedText en="About the writer" rw="Ibyerekeye umwanditsi" fr="À propos de l’auteur" /></p><h3 className="mt-3 font-black">{author.name}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{author.bio}</p></div>}
          </aside>
        </div>
      </article>

      {related.length > 0 && <section className="border-t border-slate-200 bg-[#F7F8FA] px-5 py-14"><div className="mx-auto max-w-6xl"><div className="flex items-end justify-between"><div><p className="text-[10px] font-extrabold tracking-[.18em] text-blue-600 uppercase"><LocalizedText en="Continue reading" rw="Komeza usome" fr="Continuer la lecture" /></p><h2 className="mt-2 text-3xl font-black"><LocalizedText en="More from Kigali Loaded" rw="Izindi nkuru za Kigali Loaded" fr="Plus de Kigali Loaded" /></h2></div><Link href="/articles" className="text-xs font-bold text-blue-600"><LocalizedText en="View all" rw="Reba zose" fr="Tout voir" /> →</Link></div><div className="mt-8 grid gap-5 md:grid-cols-3">{related.map((item) => <Link href={`/articles/${item.slug}`} key={item.id} className="group rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"><span className="text-[9px] font-extrabold tracking-widest text-blue-600 uppercase">{item.category}</span><h3 className="mt-3 text-lg font-black leading-snug group-hover:text-blue-700">{item.title}</h3><p className="mt-3 line-clamp-2 text-xs leading-5 text-slate-500">{item.excerpt}</p></Link>)}</div></div></section>}
    </main>
  )
}
