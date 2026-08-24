import { useRef, type ReactNode } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'

export default function ScrollReveal({
  children,
  className,
  y = 60,
  delay = 0,
  duration = 0.9,
}: {
  children: ReactNode
  className?: string
  y?: number
  delay?: number
  duration?: number
}) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.from(root.current, {
        y,
        opacity: 0,
        duration,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: root.current,
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
