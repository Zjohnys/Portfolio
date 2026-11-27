import { SKILL_GROUPS } from '../data/portfolioData'
import { SKILL_ICONS } from './skillIcons'
import { Reveal, SectionHeading } from './ui'

export default function Skills() {
  return (
    <section id="habilidades" className="section">
      <div className="container-page">
        <SectionHeading
          index="04"
          eyebrow="Stack"
          title="Ferramentas que uso no dia a dia"
          description="Ecossistema JavaScript como base, com back-end em Node.js e PHP, e IA aplicada onde faz diferença."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {SKILL_GROUPS.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.06} className="card card-hover p-7">
              <div className="mb-6 flex items-baseline justify-between gap-4">
                <h3 className="text-lg font-medium text-zinc-50">{group.title}</h3>
                <span className="font-mono text-xs text-zinc-600">{String(group.skills.length).padStart(2, '0')}</span>
              </div>
              <p className="-mt-4 mb-6 text-sm text-zinc-500">{group.description}</p>

              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const Icon = SKILL_ICONS[skill]
                  return (
                    <li
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2 text-sm text-zinc-300 transition-colors hover:border-accent/40 hover:text-zinc-50"
                    >
                      {Icon && <Icon className="text-zinc-400" size={15} />}
                      {skill}
                    </li>
                  )
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
