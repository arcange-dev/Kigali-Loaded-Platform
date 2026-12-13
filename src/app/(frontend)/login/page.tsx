import Image from 'next/image'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { staffAuth } from '@/lib/app-auth'
import LoginForm from './LoginForm'
import { LanguageSwitcher, LocalizedText } from '@/components/LocaleProvider'
import MotionAwareHeroImage from '@/components/MotionAwareHeroImage'

export default async function LoginPage() {
  if (await staffAuth.currentUser()) redirect('/workspace')
  return (
    <main className="grid min-h-screen bg-[#061326] lg:grid-cols-[1.05fr_.95fr]">
      <section className="relative hidden overflow-hidden lg:block">
        <MotionAwareHeroImage alt="Kigali Convention Centre at night" className="object-cover opacity-65" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061326]/20 to-[#061326]" />
        <div className="absolute inset-x-14 bottom-16 max-w-xl text-white">
          <p className="mb-5 text-xs font-bold tracking-[.22em] text-[#FFC400]">KIGALI LOADED NEWSROOM</p>
          <h1 className="text-6xl font-black leading-[.95] tracking-[-.05em]"><LocalizedText en="The stories start here." rw="Inkuru zitangirira hano." fr="Les histoires commencent ici." /></h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-slate-300"><LocalizedText en="A secure editorial workspace for administrators and approved entertainment and real-estate writers." rw="Urubuga rwizewe rw’abayobozi n’abanditsi bemewe b’imyidagaduro n’imitungo." fr="Un espace éditorial sécurisé pour les administrateurs et les rédacteurs agréés." /></p>
        </div>
      </section>
      <section className="flex items-center justify-center bg-[#F7F8FA] px-6 py-16">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-12 flex items-center gap-3">
            <Image src="/assets/kigali-loaded-logo.jpg" alt="Kigali Loaded" width={54} height={54} className="rounded-lg" />
            <span className="font-black tracking-tight text-[#07172D]">KIGALI<br /><b className="text-[#1263D8]">LOADED</b></span>
          </Link>
          <div className="mb-6 flex items-center justify-between"><p className="text-[10px] font-bold tracking-[.18em] text-[#1263D8]"><LocalizedText en="AUTHORIZED STAFF ONLY" rw="ABAKOZI BEMEWE GUSA" fr="PERSONNEL AUTORISÉ UNIQUEMENT" /></p><LanguageSwitcher className="text-slate-500" /></div>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-[#07172D]"><LocalizedText en="Welcome back." rw="Murakaza neza nanone." fr="Bon retour." /></h2>
          <p className="mb-8 mt-3 text-sm leading-6 text-slate-500"><LocalizedText en="Use the account created for you by a Kigali Loaded administrator." rw="Koresha konti washyiriweho n’umuyobozi wa Kigali Loaded." fr="Utilisez le compte créé par un administrateur de Kigali Loaded." /></p>
          <LoginForm />
          <p className="mt-7 text-center text-xs text-slate-400">No public registration or password recovery is available.</p>
        </div>
      </section>
    </main>
  )
}
