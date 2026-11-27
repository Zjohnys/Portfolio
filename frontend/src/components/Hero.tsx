import { motion } from 'framer-motion'
import { FiArrowDown, FiDownload, FiGithub, FiLinkedin, FiMapPin } from 'react-icons/fi'
import { EXPERIENCES, PROFILE, SKILL_GROUPS, getPortfolioStats } from '../data/portfolioData'
import { SKILL_ICONS } from './skillIcons'

const EASE = [0.22, 1, 0.36, 1] as const

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE, delay },
})

export default function Hero() {
  const stats = getPortfolioStats()
  const current = EXPERIENCES.find((e) => e.current)
  const marqueeSkills = SKILL_GROUPS.flatMap((g) => g.skills).filter((s) => SKILL_ICONS[s])

  return (
    <section className="relative pt-36 sm:pt-44">
      <div className="container-page grid items-center gap-16 lg:grid-cols-[1.25fr_1fr]">
        {/* Texto */}
        <div>
          {PROFILE.available && (
            <motion.div {...fadeUp(0)} className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] py-1.5 pl-3 pr-4 text-sm text-zinc-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Disponível para novas oportunidades
            </motion.div>
          )}

          <motion.h1
            {...fadeUp(0.08)}
            className="text-balance text-5xl font-semibold leading-[1.02] tracking-tightest text-zinc-50 sm:text-7xl"
          >
            John Lennon
            <br />
            <span className="bg-gradient-to-r from-zinc-50 via-accent-soft to-accent bg-clip-text text-transparent">
              Moreira
            </span>
          </motion.h1>

          <motion.p {...fadeUp(0.16)} className="mt-6 font-mono text-sm text-zinc-400">
            {PROFILE.role} <span className="text-zinc-600">·</span> React <span className="text-zinc-600">·</span>{' '}
            Next.js <span className="text-zinc-600">·</span> Node.js <span className="text-zinc-600">·</span> IA
          </motion.p>

          <motion.p {...fadeUp(0.24)} className="mt-5 max-w-xl text-balance text-lg leading-relaxed text-zinc-400 sm:text-xl">
            {PROFILE.headline}
          </motion.p>

          <motion.div {...fadeUp(0.32)} className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#projetos" className="btn-primary">
              Ver projetos
              <FiArrowDown />
            </a>
            <a
              href={`${import.meta.env.BASE_URL}${PROFILE.cv}`}
              download="John-Moreira-Curriculo.pdf"
              className="btn-ghost"
            >
              <FiDownload />
              Baixar CV
            </a>
            <div className="ml-1 flex items-center gap-1">
              {[
                { href: PROFILE.socials.github, icon: FiGithub, label: 'GitHub' },
                { href: PROFILE.socials.linkedin, icon: FiLinkedin, label: 'LinkedIn' },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full text-zinc-400 transition-colors hover:bg-white/5 hover:text-zinc-50"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Retrato */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.2 }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-b from-accent/40 via-white/5 to-transparent" />
          <div className="relative overflow-hidden rounded-[2rem] bg-ink-raised p-2">
            <img
              src={PROFILE.avatar}
              alt={`Foto de ${PROFILE.name}`}
              width={460}
              height={460}
              className="aspect-square w-full rounded-[1.6rem] object-cover grayscale-[15%]"
            />
            <div className="absolute inset-x-2 bottom-2 rounded-b-[1.6rem] bg-gradient-to-t from-ink via-ink/70 to-transparent p-5 pt-16">
              <p className="flex items-center gap-1.5 text-sm text-zinc-300">
                <FiMapPin className="text-accent" /> {PROFILE.location}
              </p>
            </div>
          </div>

          {current && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.7 }}
              className="absolute -bottom-6 -left-4 max-w-[260px] rounded-2xl border border-white/10 bg-zinc-900/80 p-4 shadow-2xl backdrop-blur-xl sm:-left-10"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">Atualmente</p>
              <p className="mt-1 text-sm font-medium text-zinc-100">{current.role}</p>
              <p className="text-xs leading-snug text-zinc-400">{current.company}</p>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Estatísticas */}
      <motion.div {...fadeUp(0.45)} className="container-page mt-24">
        <dl className="grid grid-cols-3 divide-x divide-white/[0.07] rounded-2xl border border-white/[0.07]">
          {[
            { value: `${stats.yearsOfExperience}+`, label: 'anos codando' },
            { value: `${stats.projectCount}`, label: 'projetos publicados' },
            { value: `${stats.technologyCount}+`, label: 'tecnologias' },
          ].map((s) => (
            <div key={s.label} className="px-4 py-6 text-center sm:px-8 sm:py-8 sm:text-left">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">{s.value}</dd>
              <dd className="mt-1 text-xs text-zinc-500 sm:text-sm">{s.label}</dd>
            </div>
          ))}
        </dl>
      </motion.div>

      {/* Faixa de tecnologias */}
      <div className="mask-fade-x mt-14 overflow-hidden" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 pr-10 hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[...marqueeSkills, ...marqueeSkills].map((skill, i) => {
            const Icon = SKILL_ICONS[skill]
            return (
              <span key={`${skill}-${i}`} className="flex items-center gap-2.5 whitespace-nowrap text-zinc-500">
                <Icon size={18} />
                <span className="text-sm">{skill}</span>
              </span>
            )
          })}
        </div>
      </div>
    </section>
  )
}
