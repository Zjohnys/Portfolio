import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'

export const NAV_LINKS = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'habilidades', label: 'Stack' },
  { id: 'formacao', label: 'Formação' },
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Destaca a seção visível no centro da tela
  useEffect(() => {
    const sections = [...NAV_LINKS.map((l) => l.id), 'contato']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        aria-label="Principal"
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border px-3 pl-5 transition-all duration-300 ${
          scrolled || isOpen
            ? 'border-white/[0.08] bg-zinc-950/70 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <a href="#" className="group flex items-center gap-2.5" aria-label="Início">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-zinc-50 font-mono text-sm font-semibold text-zinc-950 transition-transform group-hover:rotate-[-6deg]">
            J
          </span>
          <span className="hidden font-medium tracking-tight text-zinc-100 sm:inline">John Moreira</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.id} className="relative">
              <a
                href={`#${link.id}`}
                className={`relative z-10 block rounded-full px-4 py-1.5 text-sm transition-colors ${
                  active === link.id ? 'text-zinc-50' : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {link.label}
              </a>
              {active === link.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-white/[0.07]"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href="#contato" className="btn-primary hidden !py-2 sm:inline-flex">
            Vamos conversar
            <FiArrowUpRight />
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full text-zinc-300 hover:bg-white/5 md:hidden"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-white/[0.08] bg-zinc-950/90 p-2 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            {[...NAV_LINKS, { id: 'contato', label: 'Contato' }].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base ${
                  active === link.id ? 'bg-white/[0.06] text-zinc-50' : 'text-zinc-300'
                }`}
              >
                {link.label}
                <FiArrowUpRight className="text-zinc-500" />
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
