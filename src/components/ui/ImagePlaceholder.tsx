import { ImageIcon } from 'lucide-react'

interface ImagePlaceholderProps {
  src?: string
  alt: string
  shape?: 'rect' | 'circle' | 'notch'
  className?: string
}

export default function ImagePlaceholder({ src, alt, shape = 'rect', className = '' }: ImagePlaceholderProps) {
  const roundedClass = shape === 'circle' ? 'rounded-full' : shape === 'notch' ? 'rounded-[32px]' : 'rounded-[20px]'

  return (
    <div className={`relative overflow-visible ${roundedClass} ${className}`}>
      {src ? (
        <img src={src} alt={alt} className={`block h-full w-full object-cover ${roundedClass}`} />
      ) : (
        <div className={`flex h-full w-full items-center justify-center bg-placeholder ${roundedClass}`}>
          <ImageIcon className="h-1/5 w-1/5 text-black/30" aria-hidden="true" />
        </div>
      )}
      {shape === 'notch' && (
        <div
          className="absolute top-[68.6%] left-[-13.5%] h-[44.6%] w-[32%] rounded-[32px] bg-black"
          aria-hidden="true"
        />
      )}
    </div>
  )
}
