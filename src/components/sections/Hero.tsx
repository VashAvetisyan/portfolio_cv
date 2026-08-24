import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { gsap } from '../../lib/gsap'
import heroPhoto from '../../assets/HeroIMG.jpg'
import ScrollReveal from '../ScrollReveal'
import ImagePlaceholder from '../ui/ImagePlaceholder'
import SocialIcon from '../ui/SocialIcon'
import { NAME, ROLE, SOCIALS, RESUME_URL } from '../../content'

export default function Hero() {
  const [firstName, ...restName] = NAME.split(' ')
  const lastName = restName.join(' ')
  const bioRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.set('[data-bracket]', { yPercent: -50 })
      gsap.from('[data-bracket="left"]', {
        x: -600,
        opacity: 0,
        duration: 2.4,
        ease: 'power3.out',
        scrollTrigger: { trigger: bioRef.current, start: 'top 41%', toggleActions: 'play none none reverse' },
      })
      gsap.from('[data-bracket="right"]', {
        x: 600,
        opacity: 0,
        duration: 2.4,
        ease: 'power3.out',
        scrollTrigger: { trigger: bioRef.current, start: 'top 41%', toggleActions: 'play none none reverse' },
      })
    },
    { scope: bioRef },
  )

  return (
    <section id="hero" className="relative overflow-hidden px-6 pb-12 lg:px-12">
      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-10 pt-12 lg:flex-row lg:items-start lg:justify-center lg:gap-x-16.75 lg:pt-20">
        <ScrollReveal className="order-2 flex flex-col items-center gap-4 text-center lg:order-1 lg:items-end lg:text-right">
          <h1 className="font-display text-[48px] leading-13 font-semibold text-white uppercase sm:text-[68px] sm:leading-18 lg:text-[105px] lg:leading-28">
            Hey<span className="text-accent">,</span>
            <br />
            I<span className="text-accent">&apos;</span>m {firstName}
            <br />
            {lastName}
          </h1>
          <p className="font-display text-2xl tracking-wide text-white sm:text-3xl lg:text-4xl">{ROLE}</p>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="order-1 flex justify-center lg:order-2 lg:block">
          <ImagePlaceholder src={heroPhoto} alt={NAME} shape="circle" className="h-50 w-50 ring-2 ring-accent lg:hidden" />
          <div className="relative hidden lg:block">
            <ImagePlaceholder src={heroPhoto} alt={NAME} shape="notch" className="h-105 w-80" />
            <a
              href={SOCIALS.linkedin}
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-[74.2%] left-[2.5%] flex h-8 w-8 items-center justify-center text-accent transition-opacity hover:opacity-70"
            >
              <FaLinkedin className="h-full w-full" aria-hidden="true" />
            </a>
            <a
              href={SOCIALS.email}
              aria-label="Email"
              className="absolute top-[83%] left-[2.5%] flex h-8 w-8 items-center justify-center text-accent transition-opacity hover:opacity-70"
            >
              <Mail className="h-full w-full" aria-hidden="true" />
            </a>
            <a
              href={SOCIALS.github}
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-[91.8%] left-[2.5%] flex h-8 w-8 items-center justify-center text-accent transition-opacity hover:opacity-70"
            >
              <FaGithub className="h-full w-full" aria-hidden="true" />
            </a>
          </div>
        </ScrollReveal>
      </div>

      <ScrollReveal delay={0.2} className="mx-auto mt-6 flex max-w-xs justify-center gap-4 lg:hidden">
        <SocialIcon icon={FaLinkedin} href={SOCIALS.linkedin} label="LinkedIn" />
        <SocialIcon icon={Mail} href={SOCIALS.email} label="Email" />
        <SocialIcon icon={FaGithub} href={SOCIALS.github} label="GitHub" />
      </ScrollReveal>

      <div ref={bioRef} className="relative mx-auto mt-8 max-w-2xl lg:mt-[250px]">
        <span
          aria-hidden="true"
          data-bracket="left"
          className="pointer-events-none absolute top-1/2 right-full mr-6 hidden font-display text-[150px] leading-none text-accent lg:block"
        >
          {'<'}
        </span>
        <span
          aria-hidden="true"
          data-bracket="right"
          className="pointer-events-none absolute top-1/2 left-full ml-0.5 hidden font-display text-[150px] leading-none text-accent lg:block"
        >
          {'/>'}
        </span>
        <ScrollReveal delay={0.25} y={140} duration={1.8} className="text-center">
          <p className="font-sans text-lg leading-relaxed text-white/90 sm:text-xl">
            Front-End Developer building dynamic, responsive interfaces.
            <br/>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-4"
            >
              Check out my resume.
            </a>
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
