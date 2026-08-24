import type { ReactNode } from 'react'

type PillVariant = 'accent' | 'tag' | 'outline'

interface PillProps {
  children: ReactNode
  variant?: PillVariant
  href?: string
  onClick?: () => void
  className?: string
}

const VARIANT_CLASSES: Record<PillVariant, string> = {
  accent: 'bg-accent px-8 py-3 text-lg font-semibold text-black hover:bg-accent/90',
  tag: 'bg-accent-pill-bg px-4 py-2 text-sm text-white',
  outline: 'border border-white px-8 py-3 text-lg font-semibold text-white hover:bg-white/10',
}

export default function Pill({ children, variant = 'accent', href, onClick, className = '' }: PillProps) {
  const classes = `inline-flex items-center justify-center rounded-full font-sans no-underline transition-colors ${VARIANT_CLASSES[variant]} ${className}`

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={classes}>
        {children}
      </button>
    )
  }

  return <span className={classes}>{children}</span>
}
