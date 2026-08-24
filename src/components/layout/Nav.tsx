import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS, INITIALS } from '../../content'
import { useActiveSection } from '../../hooks/useActiveSection'

const SECTION_IDS = NAV_LINKS.map((link) => link.href.slice(1))

export default function Nav() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-black">
      <div className="flex h-16 items-center justify-between px-6 md:h-auto md:justify-center md:py-8">
        <a href="#hero" className="font-display text-2xl text-white no-underline md:hidden">
          {INITIALS}
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href.slice(1)
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`inline-block rounded-full px-6 py-1 font-sans text-[27px] no-underline transition-colors ${
                    isActive ? 'bg-accent text-black' : 'text-white hover:text-accent'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((prev) => !prev)}
          className="text-white md:hidden"
        >
          {open ? <X className="h-7 w-7" aria-hidden="true" /> : <Menu className="h-7 w-7" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <ul className="flex flex-col gap-1 border-t border-white/10 bg-black px-6 pb-6 md:hidden">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href.slice(1)
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-full px-5 py-3 font-sans text-lg no-underline transition-colors ${
                    isActive ? 'bg-accent text-black' : 'text-white'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>
      )}
    </header>
  )
}
