import type { TimelineItem } from '../../content'

interface TimelineProps {
  items: TimelineItem[]
}

export default function Timeline({ items }: TimelineProps) {
  return (
    <ul className="relative flex flex-col gap-10 border-l-2 border-accent pl-8 sm:pl-10">
      {items.map((item) => (
        <li key={item.title} className="relative">
          <span className="absolute top-2 -left-[41px] h-3 w-3 rounded-full bg-accent ring-4 ring-black sm:-left-[49px]" />
          <p className="font-display text-2xl text-white sm:text-3xl">{item.title}</p>
          <p className="mt-1 font-sans text-base text-accent sm:text-lg">
            {item.place} · {item.period}
          </p>
          <p className="mt-3 font-sans text-base leading-relaxed text-white/80 sm:text-lg">{item.description}</p>
        </li>
      ))}
    </ul>
  )
}
