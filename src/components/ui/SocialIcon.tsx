import type { ComponentType } from 'react'

interface SocialIconProps {
  icon: ComponentType<{ className?: string }>
  href: string
  label: string
  size?: 'sm' | 'lg'
}

export default function SocialIcon({ icon: Icon, href, label, size = 'sm' }: SocialIconProps) {
  const wrapperClasses = size === 'lg' ? 'h-16 w-16 sm:h-20 sm:w-20' : 'h-10 w-10'
  const iconClasses = size === 'lg' ? 'h-7 w-7 sm:h-8 sm:w-8' : 'h-5 w-5'
  const isExternal = href.startsWith('http')

  return (
    <a
      href={href}
      aria-label={label}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={`inline-flex items-center justify-center rounded-full text-accent transition-opacity hover:opacity-70 ${wrapperClasses}`}
    >
      <Icon className={iconClasses} aria-hidden="true" />
    </a>
  )
}
