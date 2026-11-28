import { FiAward, FiBookOpen } from 'react-icons/fi'
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData'
import { Reveal, SectionHeading } from './ui'

export default function Education() {
  return (
    <section id="formacao" className="section">
      <div className="container-page">
        <SectionHeading index="05" eyebrow="Formação" title="Formação e certificações" />

        <div className="grid gap-4 lg:grid-cols-5">
          <div className="grid content-start gap-4 lg:col-span-3">
            {EDUCATION.map((ed, i) => (
              <Reveal key={ed.course} delay={i * 0.06} className="card card-hover flex gap-5 p-7">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-accent">
                  <FiBookOpen size={18} />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-xs text-zinc-500">
                    {ed.period} · {ed.degree}
                  </p>
                  <h3 className="mt-1.5 text-lg font-medium text-zinc-50">{ed.course}</h3>
                  <p className="text-sm text-zinc-400">{ed.school}</p>
                  {'detail' in ed && ed.detail && <p className="mt-2 text-sm text-zinc-500">{ed.detail}</p>}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="card p-7 lg:col-span-2">
            <div className="mb-5 flex items-center gap-2.5">
              <FiAward className="text-accent" size={18} />
              <h3 className="font-medium text-zinc-50">Certificações</h3>
            </div>
            <ul className="divide-y divide-white/[0.06]">
              {CERTIFICATIONS.map((c) => (
                <li key={c.name} className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="text-sm leading-snug text-zinc-300">{c.name}</p>
                    {c.issuer && <p className="mt-0.5 text-xs text-zinc-500">{c.issuer}</p>}
                  </div>
                  {c.hours && <span className="shrink-0 font-mono text-xs text-zinc-500">{c.hours}</span>}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
