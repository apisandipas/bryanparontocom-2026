import { ExternalLink } from 'lucide-react'
import { projects } from '../../../content/projects'
import { GlassCard } from '../ui/GlassCard'

const shadowColors: Array<'green' | 'orange' | 'aqua' | 'purple'> = [
  'green', 'orange', 'aqua', 'purple',
]

export function Projects() {
  return (
    <section id="projects" className="py-20 px-6 bg-ef-bg-soft dark:bg-efd-bg-soft
      border-y-3 border-ef-fg-strong dark:border-efd-fg">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-2
          text-ef-fg-strong dark:text-efd-fg-strong">
          Projects
        </h2>
        <p className="cursive text-ef-green dark:text-efd-green mb-12">
          things I&apos;ve built
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <GlassCard
              key={project.title}
              as="article"
              shadow={shadowColors[i % shadowColors.length]}
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-semibold
                  text-ef-fg-strong dark:text-efd-fg-strong
                  not-italic">
                  {project.title}
                </h3>
                {project.link !== '#' && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title}`}
                    className="text-ef-fg dark:text-efd-fg
                      hover:text-ef-green dark:hover:text-efd-green
                      transition-colors duration-200"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
              <p className="text-sm leading-relaxed mb-4
                text-ef-fg dark:text-efd-fg">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 font-mono font-semibold
                      bg-ef-bg dark:bg-efd-bg
                      border-2 border-ef-fg-strong dark:border-efd-fg
                      text-ef-fg-strong dark:text-efd-fg"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
