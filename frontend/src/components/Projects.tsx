import { FiArrowUpRight, FiExternalLink, FiGithub } from 'react-icons/fi'
import { PORTFOLIO_PROJECTS, PROFILE, type PortfolioProject } from '../data/portfolioData'
import { SKILL_ICONS } from './skillIcons'
import { Reveal, SectionHeading } from './ui'

function ProjectCover({ project, large }: { project: PortfolioProject; large?: boolean }) {
  const icons = project.tags.map((t) => SKILL_ICONS[t]).filter(Boolean).slice(0, 4)

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-white/[0.06] bg-ink-raised ${
        large ? 'aspect-[16/9]' : 'aspect-[16/10]'
      }`}
    >
      <div aria-hidden className="absolute inset-0 bg-grid opacity-60 [background-size:28px_28px]" />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.12] blur-3xl transition-opacity duration-500 group-hover:opacity-100 sm:opacity-60"
      />
      <div className="absolute inset-0 grid place-items-center">
        <span
          className={`transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-110 ${
            large ? 'text-7xl' : 'text-5xl'
          }`}
          aria-hidden
        >
          {project.image}
        </span>
      </div>
      {icons.length > 0 && (
        <div className="absolute bottom-3 left-3 flex gap-1.5">
          {icons.map((Icon, i) => (
            <span
              key={i}
              className="grid h-7 w-7 place-items-center rounded-lg border border-white/[0.08] bg-zinc-950/70 text-zinc-300 backdrop-blur"
            >
              <Icon size={13} />
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

function ProjectCard({ project, large }: { project: PortfolioProject; large?: boolean }) {
  return (
    <article className="card card-hover group relative flex h-full flex-col p-3">
      <ProjectCover project={project} large={large} />

      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className={`font-medium tracking-tight text-zinc-50 ${large ? 'text-xl' : 'text-lg'}`}>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="after:absolute after:inset-0 after:rounded-2xl focus-visible:ring-0 [&:focus-visible]:after:ring-2 [&:focus-visible]:after:ring-accent/70"
            >
              {project.title}
            </a>
          </h3>
          <FiArrowUpRight
            className="mt-1 shrink-0 text-zinc-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
            size={18}
          />
        </div>

        <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.description}</p>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          {project.tags.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 -my-2 ml-auto inline-flex items-center gap-1.5 py-2 text-xs font-medium text-accent hover:text-accent-soft"
            >
              <FiExternalLink size={13} /> Ver online
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const featured = PORTFOLIO_PROJECTS.filter((p) => p.featured)
  const others = PORTFOLIO_PROJECTS.filter((p) => !p.featured)

  return (
    <section id="projetos" className="section">
      <div className="container-page">
        <SectionHeading
          index="02"
          eyebrow="Projetos"
          title="Trabalhos selecionados"
          description="Do e-commerce full-stack à otimização industrial — projetos onde coloquei em prática front-end, back-end e regras de negócio."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {featured.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.08} className="h-full">
              <ProjectCard project={project} large />
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.06} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex justify-center">
          <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <FiGithub />
            Ver todos no GitHub
            <FiArrowUpRight />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
