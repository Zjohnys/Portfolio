import { useState, type ChangeEvent, type FormEvent } from 'react'
import { FiArrowUpRight, FiCheck, FiCopy, FiGithub, FiInstagram, FiLinkedin, FiMail, FiPhone, FiSend } from 'react-icons/fi'
import { PROFILE } from '../data/portfolioData'
import { Reveal, SectionHeading } from './ui'

const inputClass =
  'w-full rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-accent/60 focus:bg-white/[0.04] focus:outline-none focus-visible:ring-0'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  // Sem backend (GitHub Pages): envia via FormSubmit, que repassa para o Gmail.
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          nome: form.name,
          email: form.email,
          mensagem: form.message,
          _subject: `Contato pelo portfólio — ${form.name}`,
          _replyto: form.email,
          _template: 'table',
          _captcha: 'false',
        }),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok || data?.success === false || data?.success === 'false') throw new Error(data?.message)
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const whatsapp = `https://wa.me/${PROFILE.phoneHref.replace(/\D/g, '')}`

  return (
    <section id="contato" className="section">
      <div className="container-page">
        <SectionHeading
          index="06"
          eyebrow="Contato"
          title={
            <>
              Tem um projeto ou vaga? <span className="text-zinc-500">Vamos conversar.</span>
            </>
          }
          description="Estou aberto a oportunidades como desenvolvedor e a colaborar em projetos que gerem impacto real."
        />

        <div className="grid gap-4 lg:grid-cols-5">
          {/* Canais */}
          <Reveal className="flex flex-col gap-4 lg:col-span-2">
            <div className="card p-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">E-mail</p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <a href={`mailto:${PROFILE.email}`} className="link-underline truncate text-lg text-zinc-50">
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copiar e-mail"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/[0.08] text-zinc-400 transition-colors hover:border-white/20 hover:text-zinc-50"
                >
                  {copied ? <FiCheck className="text-emerald-400" /> : <FiCopy size={15} />}
                </button>
              </div>
              <p aria-live="polite" className="mt-1 h-4 text-xs text-emerald-400">
                {copied ? 'Copiado!' : ''}
              </p>
            </div>

            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="card card-hover group flex items-center justify-between p-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">Telefone / WhatsApp</p>
                <p className="mt-2 flex items-center gap-2 text-lg text-zinc-50">
                  <FiPhone size={16} className="text-accent" /> {PROFILE.phone}
                </p>
              </div>
              <FiArrowUpRight className="text-zinc-500 transition-colors group-hover:text-accent" />
            </a>

            <div className="grid grid-cols-3 gap-4">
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
                  className="card card-hover flex flex-col items-center gap-2 py-5 text-zinc-400 hover:text-zinc-50"
                >
                  <Icon size={20} />
                  <span className="text-xs">{label}</span>
                </a>
              ))}
            </div>
          </Reveal>

          {/* Formulário */}
          <Reveal delay={0.1} className="card p-6 sm:p-8 lg:col-span-3">
            <form onSubmit={handleSubmit} className="flex h-full flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm text-zinc-400">Nome</span>
                  <input name="name" required value={form.name} onChange={handleChange} placeholder="Seu nome" autoComplete="name" className={inputClass} />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm text-zinc-400">E-mail</span>
                  <input
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="voce@empresa.com"
                    autoComplete="email"
                    className={inputClass}
                  />
                </label>
              </div>
              <label className="flex flex-1 flex-col">
                <span className="mb-2 block text-sm text-zinc-400">Mensagem</span>
                <textarea
                  name="message"
                  required
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Conte um pouco sobre o projeto ou a vaga…"
                  className={`${inputClass} flex-1 resize-none`}
                />
              </label>
              <div className="flex flex-col-reverse items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p aria-live="polite" className="flex items-center gap-1.5 text-xs">
                  {status === 'success' && (
                    <span className="flex items-center gap-1.5 text-emerald-400">
                      <FiCheck /> Mensagem enviada! Obrigado pelo contato.
                    </span>
                  )}
                  {status === 'error' && (
                    <span className="text-red-400">
                      Não foi possível enviar. Tente pelo{' '}
                      <a href={`mailto:${PROFILE.email}`} className="underline">
                        e-mail direto
                      </a>
                      .
                    </span>
                  )}
                  {(status === 'idle' || status === 'sending') && (
                    <span className="flex items-center gap-1.5 text-zinc-500">
                      <FiMail /> A mensagem chega direto no meu e-mail.
                    </span>
                  )}
                </p>
                <button type="submit" disabled={status === 'sending'} className="btn-primary disabled:cursor-wait disabled:opacity-60">
                  {status === 'sending' ? 'Enviando…' : 'Enviar mensagem'}
                  <FiSend />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
