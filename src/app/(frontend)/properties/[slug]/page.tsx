import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import type { Media } from '@/payload-types'
import ShareButton from '@/components/ShareButton'
import { getPublicProperties, getPublicProperty } from '@/lib/content'
import { LanguageSwitcher, LocalizedText } from '@/components/LocaleProvider'
import BackButton from '@/components/BackButton'

type PropertyPageProps = { params: Promise<{ slug: string }> }

function asMedia(value: string | Media | null | undefined) {
  return typeof value === 'object' && value?.url ? value : null
}

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const { slug } = await params
  const property = await getPublicProperty(slug)
  if (!property) return {}
  const image = (property.images ?? []).map(asMedia).find(Boolean)
  return {
    title: `${property.title} | Kigali Loaded Homes`,
    description: property.description.slice(0, 160),
    openGraph: {
      title: property.title,
      description: property.description.slice(0, 200),
      images: [image?.url ?? '/assets/kigali-convention-hero.png'],
    },
  }
}

export async function generateStaticParams() {
  const properties = await getPublicProperties(100)
  return properties.map((property) => ({ slug: property.slug }))
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { slug } = await params
  const [property, allProperties] = await Promise.all([getPublicProperty(slug), getPublicProperties(12)])
  if (!property) notFound()
  const images = (property.images ?? []).map(asMedia).filter((media): media is Media => Boolean(media))
  const hero = images[0]
  const author = typeof property.author === 'object' ? property.author : null
  const related = allProperties.filter((item) => item.slug !== property.slug).slice(0, 3)
  const listingLabel = property.listingType.split('-').map((word) => word[0].toUpperCase() + word.slice(1)).join(' ')
  const facts: Array<{ label: string; value: string | number }> = [
    ...(property.bedrooms != null ? [{ label: 'Bedrooms', value: property.bedrooms }] : []),
    ...(property.bathrooms != null ? [{ label: 'Bathrooms', value: property.bathrooms }] : []),
    ...(property.size != null ? [{ label: 'Size', value: `${property.size.toLocaleString()} m²` }] : []),
    { label: 'Property type', value: property.propertyType },
    ...(property.district ? [{ label: 'District', value: property.district }] : []),
    { label: 'Listing', value: listingLabel },
  ]

  return (
    <main className="min-h-screen bg-[#F5F7FA] text-[#101318]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#07172D]/95 px-5 py-4 text-white backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4"><div className="flex items-center gap-3"><BackButton fallbackHref="/properties" /><Link href="/" className="hidden items-center gap-3 font-black sm:flex"><Image src="/assets/kigali-loaded-logo.jpg" alt="Kigali Loaded" width={44} height={44} className="rounded-lg" />KIGALI LOADED</Link></div><div className="flex items-center gap-4"><LanguageSwitcher /><Link href="/properties" className="text-xs font-bold"><LocalizedText en="All properties" rw="Imitungo yose" fr="Tous les biens" /></Link></div></div>
      </header>

      <section className="page-reveal mx-auto max-w-6xl px-5 py-10 md:py-14">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
          <div><div className="flex flex-wrap items-center gap-2 text-[10px] font-extrabold tracking-[.16em] uppercase"><span className="text-blue-600">Kigali Loaded Homes</span><span className="text-slate-300">/</span><span className="text-slate-500">{listingLabel}</span></div><h1 className="mt-3 max-w-4xl text-4xl font-black tracking-[-.04em] md:text-6xl">{property.title}</h1><p className="mt-4 text-sm font-semibold text-slate-500">{property.location}{property.district ? `, ${property.district}` : ''}</p></div>
          <ShareButton title={property.title} />
        </div>

        <div className="grid gap-3 md:grid-cols-[2fr_1fr]">
          <div className="relative h-[58vw] min-h-[360px] max-h-[640px] overflow-hidden rounded-2xl bg-slate-200"><Image src={hero?.url ?? '/assets/kigali-convention-hero.png'} alt={hero?.alt || property.title} fill priority sizes="(max-width: 768px) 100vw, 66vw" className="object-cover" /><span className="absolute left-5 top-5 rounded-full bg-[#FFC400] px-4 py-2 text-[10px] font-black uppercase text-[#07172D]">{listingLabel}</span></div>
          <div className="hidden gap-3 md:grid">
            {(images.length > 1 ? images.slice(1, 3) : [null, null]).map((media, index) => <div key={media?.id ?? index} className="relative min-h-0 overflow-hidden rounded-2xl bg-slate-200"><Image src={media?.url ?? '/assets/kigali-convention-hero.png'} alt={media?.alt || `${property.title} view ${index + 2}`} fill sizes="33vw" className="object-cover" /></div>)}
          </div>
        </div>

        <div className="mt-9 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-9">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-3">
              {facts.map((fact) => <div key={fact.label} className="bg-white p-4"><span className="block text-[9px] font-bold tracking-widest text-slate-400 uppercase">{fact.label}</span><b className="mt-2 block text-sm">{fact.value}</b></div>)}
            </div>

            <h2 className="mb-4 mt-9 text-2xl font-black"><LocalizedText en="About this property" rw="Ibyerekeye uyu mutungo" fr="À propos de ce bien" /></h2>
            <div className="article-prose"><p>{property.description}</p></div>

            {(property.amenities?.length ?? 0) > 0 && <section className="mt-10 border-t border-slate-200 pt-8"><h2 className="mb-5 text-2xl font-black"><LocalizedText en="Amenities and features" rw="Ibikoresho n’ibiranga umutungo" fr="Équipements et caractéristiques" /></h2><div className="grid gap-3 sm:grid-cols-2">{property.amenities?.map((item, index) => <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 text-sm font-semibold" key={item.id ?? index}><span className="h-2 w-2 rounded-full bg-blue-600" />{item.name}</div>)}</div></section>}

            {images.length > 3 && <section className="mt-10 border-t border-slate-200 pt-8"><h2 className="mb-5 text-2xl font-black"><LocalizedText en="Property gallery" rw="Amafoto y’umutungo" fr="Galerie du bien" /></h2><div className="grid gap-4 sm:grid-cols-2">{images.slice(3).map((media) => <div key={media.id} className="relative aspect-[4/3] overflow-hidden rounded-xl"><Image src={media.url!} alt={media.alt || property.title} fill sizes="(max-width: 640px) 100vw, 40vw" className="object-cover transition duration-500 hover:scale-[1.02]" /></div>)}</div></section>}

            <p className="mt-10 border-l-4 border-amber-400 bg-amber-50 p-5 text-xs leading-6 text-amber-900"><LocalizedText en="Important: Confirm availability, ownership, documents and financial terms directly with the listing contact before paying or signing an agreement." rw="Icyitonderwa: Emeza ko umutungo uhari, nyirawo, ibyangombwa n’amasezerano y’imari n’uwo kuvugana na we mbere yo kwishyura." fr="Important : confirmez la disponibilité, la propriété, les documents et les conditions financières avec le contact avant tout paiement." /></p>
          </article>

          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="rounded-2xl bg-[#07172D] p-7 text-white shadow-xl">
              <span className="text-[9px] font-bold tracking-widest text-[#FFC400]"><LocalizedText en="LISTING PRICE" rw="IGICIRO" fr="PRIX DE L’ANNONCE" /></span>
              <strong className="mt-3 block text-3xl">{property.currency ?? 'RWF'} {property.price.toLocaleString()}</strong>
              <div className="my-6 border-t border-white/15" />
              <p className="text-xs text-slate-400"><LocalizedText en="Contact for this listing" rw="Uwo kuvugana na we" fr="Contact pour cette annonce" /></p>
              <b className="mt-2 block text-lg">{property.contact?.name || 'Kigali Loaded Real Estate'}</b>
              <a href={`tel:${property.contact.phone}`} className="mt-5 block rounded-lg bg-[#FFC400] px-5 py-3.5 text-center text-xs font-black text-[#07172D]"><LocalizedText en="Call" rw="Hamagara" fr="Appeler" /> {property.contact.phone}</a>
              {property.contact.email && <a href={`mailto:${property.contact.email}`} className="mt-3 block rounded-lg border border-white/20 px-5 py-3.5 text-center text-xs font-bold text-white"><LocalizedText en="Send email" rw="Ohereza imeyili" fr="Envoyer un e-mail" /></a>}
              {author && <p className="mt-6 border-t border-white/10 pt-5 text-[10px] leading-5 text-slate-400"><LocalizedText en="Listing managed by" rw="Umutungo ucungwa na" fr="Annonce gérée par" /> <b className="text-white">{author.name}</b></p>}
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && <section className="border-t border-slate-200 bg-white px-5 py-14"><div className="mx-auto max-w-6xl"><div className="flex items-end justify-between"><h2 className="text-3xl font-black"><LocalizedText en="More properties" rw="Indi mitungo" fr="Plus de biens" /></h2><Link href="/properties" className="text-xs font-bold text-blue-600"><LocalizedText en="View all" rw="Reba yose" fr="Tout voir" /> →</Link></div><div className="mt-8 grid gap-5 md:grid-cols-3">{related.map((item) => { const image = (item.images ?? []).map(asMedia).find(Boolean); return <Link href={`/properties/${item.slug}`} key={item.id} className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"><div className="relative aspect-[16/10] bg-slate-100"><Image src={image?.url ?? '/assets/kigali-convention-hero.png'} alt={image?.alt || item.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-[1.02]" /></div><div className="p-5"><span className="text-[9px] font-bold tracking-widest text-blue-600 uppercase">{item.location}</span><h3 className="mt-2 text-lg font-black">{item.title}</h3><strong className="mt-4 block text-sm">{item.currency ?? 'RWF'} {item.price.toLocaleString()}</strong></div></Link> })}</div></div></section>}
    </main>
  )
}
