import { Mail } from 'lucide-react'
import { FaLinkedin } from 'react-icons/fa'
import ScrollReveal from '../ScrollReveal'
import SocialIcon from '../ui/SocialIcon'
import { SOCIALS, LOCATION, PHONE, EMAIL } from '../../content'

export default function Contact() {
  return (
    <section id="contact" className="px-6 pt-16 pb-24 lg:px-12 lg:pt-22 lg:pb-32">
      <ScrollReveal className="mx-auto max-w-5xl">
        <h2 className="text-right font-display text-6xl text-white sm:text-7xl lg:text-8xl">Contact.</h2>
      </ScrollReveal>

      <ScrollReveal delay={0.1} className="mx-auto mt-8 max-w-4xl">
        <p className="text-center font-sans text-lg leading-relaxed text-white sm:text-xl">
          Got a project in mind or just want to say hi? Let&apos;s talk.
        </p>
        <p className="mt-3 text-center font-sans text-base text-white/60 sm:text-lg">
          {LOCATION} ·{' '}
          <a href={`tel:${PHONE.replace(/\s+/g, '')}`} className="text-accent underline underline-offset-4">
            {PHONE}
          </a>{' '}
          ·{' '}
          <a href={SOCIALS.email} className="text-accent underline underline-offset-4">
            {EMAIL}
          </a>
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.15} className="mx-auto mt-10 flex flex-col items-center gap-6">
        <p className="font-sans text-lg text-white sm:text-xl">Message me on my socials!</p>
        <div className="flex gap-6">
          <SocialIcon icon={FaLinkedin} href={SOCIALS.linkedin} label="LinkedIn" size="lg" />
          <SocialIcon icon={Mail} href={SOCIALS.email} label="Email" size="lg" />
        </div>
      </ScrollReveal>
    </section>
  )
}
