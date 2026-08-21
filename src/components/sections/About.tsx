import ScrollReveal from '../ScrollReveal'

export default function About() {
  return (
    <section
      id="about"
      className="flex min-h-svh items-center justify-center bg-neutral-950"
    >
      <ScrollReveal>
        <h2 className="text-4xl font-semibold text-neutral-100">About</h2>
      </ScrollReveal>
    </section>
  )
}
