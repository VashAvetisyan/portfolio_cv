import ScrollReveal from '../ScrollReveal'
import ProjectCard from '../ui/ProjectCard'
import { PROJECTS } from '../../content'

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-24 lg:px-12 lg:py-32">
      <ScrollReveal className="mx-auto max-w-5xl">
        <h2 className="text-right font-display text-6xl text-white sm:text-7xl lg:text-8xl">Projects.</h2>
      </ScrollReveal>

      <div className="mx-auto mt-10 flex max-w-5xl flex-col gap-10">
        {PROJECTS.map((project, index) => (
          <ScrollReveal key={project.id} delay={index * 0.1}>
            <ProjectCard project={project} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
