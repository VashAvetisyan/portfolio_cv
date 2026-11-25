import { ArrowUpRight } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import type { Project } from '../../content'
import ImagePlaceholder from './ImagePlaceholder'
import Pill from './Pill'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="flex flex-col gap-6 rounded-[20px] border border-accent p-6 sm:p-8 lg:flex-row lg:gap-10 lg:p-10">
      <ImagePlaceholder
        src={project.thumbnail}
        alt={project.title}
        shape="rect"
        className={`w-full shrink-0 self-start lg:w-[43%] ${project.thumbnail ? '' : 'aspect-517/341'}`}
      />
      <div className="flex flex-1 flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-4xl text-white sm:text-5xl">{project.title}</h3>
          <div className="flex shrink-0 items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} on GitHub`}
                className="text-accent transition-opacity hover:opacity-70"
              >
                <FaGithub className="h-6 w-6" aria-hidden="true" />
              </a>
            )}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live link`}
              className="text-accent transition-opacity hover:opacity-70"
            >
              <ArrowUpRight className="h-6 w-6" aria-hidden="true" />
            </a>
          </div>
        </div>
        <p className="font-sans text-lg leading-relaxed text-white/90 sm:text-xl">{project.description}</p>
        <div className="flex flex-wrap gap-3">
          {project.tags.map((tag) => (
            <Pill key={tag} variant="tag">
              {tag}
            </Pill>
          ))}
        </div>
      </div>
    </div>
  )
}
