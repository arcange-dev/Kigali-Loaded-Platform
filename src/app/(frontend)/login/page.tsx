import Image from 'next/image'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { staffAuth } from '@/lib/app-auth'
import LoginForm from './LoginForm'

export default async function LoginPage() {
  if (await staffAuth.currentUser()) redirect('/workspace')
  return (
    <main className="grid min-h-screen bg-[#061326] lg:grid-cols-[1.05fr_.95fr]">
      <section className="relative hidden overflow-hidden lg:block">
        <Image src="/assets/kigali-convention-hero.png" alt="Kigali Convention Centre at night" fill priority className="object-cover opacity-65" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061326]/20 to-[#061326]" />
        <div className="absolute inset-x-14 bottom-16 max-w-xl text-white">
          <p className="mb-5 text-xs font-bold tracking-[.22em] text-[#FFC400]">KIGALI LOADED NEWSROOM</p>
          <h1 className="font-serif text-6xl leading-[.95]">The stories start here.</h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-slate-300">A secure editorial workspace for administrators and approved entertainment and real-estate writers.</p>
        </div>
      </section>
      <section className="flex items-center justify-center bg-[#F7F8FA] px-6 py-16">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-12 flex items-center gap-3">
            <Image src="/assets/kigali-loaded-logo.jpg" alt="Kigali Loaded" width={54} height={54} className="rounded-lg" />
            <span className="font-black tracking-tight text-[#07172D]">KIGALI<br /><b className="text-[#1263D8]">LOADED</b></span>
          </Link>
          <p className="text-[10px] font-bold tracking-[.18em] text-[#1263D8]">AUTHORIZED STAFF ONLY</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-[#07172D]">Welcome back.</h2>
          <p className="mb-8 mt-3 text-sm leading-6 text-slate-500">Use the account created for you by a Kigali Loaded administrator.</p>
          <LoginForm />
          <p className="mt-7 text-center text-xs text-slate-400">No public registration or password recovery is available.</p>
        </div>
      </section>
    </main>
  )
}
