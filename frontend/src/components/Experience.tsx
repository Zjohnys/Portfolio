import { motion } from 'framer-motion'
import { EXPERIENCES } from '../data/portfolioData'
import { SectionHeading } from './ui'

export default function Experience() {
  return (
    <section id="experiencia" className="section">
      <div className="container-page">
        <SectionHeading
          index="03"
          eyebrow="Experiência"
          title="Onde já atuei"
          description="Uma trajetória que começou na análise de dados de negócio, passou pelo ensino e suporte de tecnologia e chegou ao desenvolvimento de produtos."
        />

        <ol className="relative">
          {EXPERIENCES.map((exp, i) => (
            <motion.li
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}
              className="relative grid gap-3 border-t border-white/[0.07] py-10 md:grid-cols-[220px_1fr] md:gap-10"
            >
                <div className="flex flex-row flex-wrap items-center gap-x-3 gap-y-1 md:flex-col md:items-start">
                  <p className="font-mono text-sm text-zinc-300">{exp.period}</p>
                  <p className="text-sm text-zinc-500">{exp.location}</p>
                  {exp.current && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300 md:mt-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Atual
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-xl font-medium tracking-tight text-zinc-50 sm:text-2xl">{exp.role}</h3>
                  <p className="mt-1 text-accent">{exp.company}</p>
                  <p className="mt-4 max-w-2xl leading-relaxed text-zinc-400">{exp.summary}</p>

                  {exp.highlights.length > 0 && (
                    <ul className="mt-4 max-w-2xl space-y-2">
                      {exp.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-sm leading-relaxed text-zinc-400">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-600" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}

                  {exp.tags && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {exp.tags.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
