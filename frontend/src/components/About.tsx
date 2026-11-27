import { FiCode, FiCpu, FiGlobe, FiTrendingUp, FiUsers, FiZap } from 'react-icons/fi'
import { LANGUAGES, PROFILE } from '../data/portfolioData'
import { Reveal, SectionHeading } from './ui'

const PRINCIPLES = [
  { icon: FiCode, title: 'Clean Code & POO', text: 'Código legível, testável e fácil de evoluir.' },
  { icon: FiZap, title: 'Performance', text: 'Interfaces rápidas e leves em qualquer dispositivo.' },
  { icon: FiUsers, title: 'Acessibilidade', text: 'Produtos pensados para todas as pessoas.' },
]

export default function About() {
  return (
    <section id="sobre" className="section">
      <div className="container-page">
        <SectionHeading
          index="01"
          eyebrow="Sobre"
          title={
            <>
              Desenvolvimento web <span className="text-zinc-500">com uma camada de inteligência.</span>
            </>
          }
        />

        <div className="grid gap-4 lg:grid-cols-3">
          {/* Bio */}
          <Reveal className="card p-7 sm:p-9 lg:col-span-2 lg:row-span-2">
            <div className="space-y-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
              {PROFILE.about.map((p, i) => (
                <p key={i} className={i === 0 ? 'text-zinc-200' : undefined}>
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-10 grid gap-6 border-t border-white/[0.07] pt-8 sm:grid-cols-3">
              {PRINCIPLES.map(({ icon: Icon, title, text }) => (
                <div key={title}>
                  <Icon className="mb-3 text-accent" size={20} />
                  <p className="font-medium text-zinc-100">{title}</p>
                  <p className="mt-1 text-sm text-zinc-500">{text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Diferencial IA */}
          <Reveal delay={0.1} className="card relative overflow-hidden p-7">
            <div
              aria-hidden
              className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/20 blur-3xl"
            />
            <FiCpu className="relative mb-5 text-accent" size={24} />
            <p className="relative text-lg font-medium text-zinc-50">Web + IA</p>
            <p className="relative mt-2 text-sm leading-relaxed text-zinc-400">
              Integração de APIs de LLMs e engenharia de prompt para criar funcionalidades inteligentes em produtos web.
            </p>
            <div className="relative mt-4 flex flex-wrap gap-2">
              <span className="chip">
                <FiTrendingUp /> Visão de negócio (Finanças)
              </span>
            </div>
          </Reveal>

          {/* Idiomas */}
          <Reveal delay={0.15} className="card p-7">
            <FiGlobe className="mb-5 text-accent" size={24} />
            <p className="text-lg font-medium text-zinc-50">Idiomas</p>
            <ul className="mt-4 space-y-2.5">
              {LANGUAGES.map((l) => (
                <li key={l.name} className="flex items-center justify-between text-sm">
                  <span className="text-zinc-300">{l.name}</span>
                  <span className="font-mono text-xs text-zinc-500">{l.level}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
