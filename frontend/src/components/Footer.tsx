import { FiArrowUp, FiGithub, FiInstagram, FiLinkedin } from 'react-icons/fi'
import { PROFILE } from '../data/portfolioData'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/[0.07]">
      <div className="container-page flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <p className="text-sm text-zinc-500">
          © {year} {PROFILE.shortName}. Feito com React e Tailwind CSS.
        </p>

        <div className="flex items-center gap-1">
          {[
            { href: PROFILE.socials.github, icon: FiGithub, label: 'GitHub' },
            { href: PROFILE.socials.linkedin, icon: FiLinkedin, label: 'LinkedIn' },
            { href: PROFILE.socials.instagram, icon: FiInstagram, label: 'Instagram' },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="grid h-9 w-9 place-items-center rounded-full text-zinc-500 transition-colors hover:bg-white/5 hover:text-zinc-50"
            >
              <Icon size={16} />
            </a>
          ))}
          <a
            href="#"
            aria-label="Voltar ao topo"
            className="ml-2 grid h-9 w-9 place-items-center rounded-full border border-white/[0.08] text-zinc-400 transition-colors hover:border-white/20 hover:text-zinc-50"
          >
            <FiArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
