import { NAME } from '../../content'

export default function Footer() {
  return (
    <footer className="bg-accent px-6 py-10 shadow-inner sm:py-12 lg:py-10">
      <p className="text-center font-sans text-lg font-medium text-black sm:text-xl lg:text-2xl">
        Designed and Developed by {NAME}
      </p>
    </footer>
  )
}
