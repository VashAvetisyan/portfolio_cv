import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../lib/gsap'

export default function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from('.hero-eyebrow', { y: 20, opacity: 0, duration: 0.6 })
        .from('.hero-name', { y: 40, opacity: 0, duration: 0.9 }, '-=0.3')
        .from('.hero-tagline', { y: 20, opacity: 0, duration: 0.7 }, '-=0.5')
        .from('.hero-cta', { y: 20, opacity: 0, duration: 0.6 }, '-=0.4')
        .from('.hero-scroll-cue', { opacity: 0, duration: 0.6 }, '-=0.2')

      // Slow, endless drift for each blob independently.
      gsap.to('.hero-blob-1', {
        x: 80,
        y: -60,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to('.hero-blob-2', {
        x: -70,
        y: 60,
        duration: 13,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to('.hero-blob-3', {
        x: 50,
        y: 70,
        duration: 16,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      // The whole gradient field slowly rotates, carrying the blobs
      // through a continuous circular drift so the background never
      // looks static, even between the yoyo turns above.
      gsap.to('.hero-field', {
        rotate: 360,
        duration: 90,
        repeat: -1,
        ease: 'none',
      })

      gsap.to('.hero-scroll-cue', {
        y: 10,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="hero"
      className="relative flex min-h-svh items-center justify-center overflow-hidden bg-neutral-950"
    >
      <div className="hero-field pointer-events-none absolute inset-0">
        <div className="hero-blob-1 absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-violet-600/30 blur-3xl" />
        <div className="hero-blob-2 absolute -right-24 bottom-1/4 h-96 w-96 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="hero-blob-3 absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <p className="hero-eyebrow mb-4 text-sm font-medium uppercase tracking-[0.3em] text-violet-400">
          Frontend Developer
        </p>
        <h1 className="hero-name text-shimmer text-5xl font-bold tracking-tight sm:text-7xl">
          Vash Avetisyan
        </h1>
        <p className="hero-tagline mt-6 max-w-xl text-lg text-neutral-400">
          Ես կառուցում եմ արագ, մաքուր և տպավորիչ վեբ ինտերֆեյսներ, որտեղ
          դիզայնը և կոդը աշխատում են միասին։
        </p>
        <a
          href="#projects"
          className="hero-cta mt-10 rounded-full bg-violet-600 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
        >
          Տեսնել աշխատանքները
        </a>
      </div>

      <div className="hero-scroll-cue absolute bottom-10 left-1/2 z-10 -translate-x-1/2">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-neutral-600 p-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-neutral-400" />
        </div>
      </div>
    </section>
  )
}
