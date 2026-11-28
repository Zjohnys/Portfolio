// Fonte única de conteúdo do portfólio. Edite aqui para atualizar o site.

export const PROFILE = {
  name: 'John Lennon Moreira',
  shortName: 'John Moreira',
  role: 'Desenvolvedor Full-Stack',
  headline: 'Construo produtos web rápidos e bem acabados — do banco de dados à interface — com integração de IA.',
  location: 'Juazeiro do Norte, CE · Brasil',
  email: 'johnmoreira42@gmail.com',
  phone: '+55 (88) 99204-3883',
  phoneHref: 'tel:+5588992043883',
  avatar: 'https://avatars.githubusercontent.com/u/90204879?v=4',
  cv: 'JohnMoreira_CV.pdf',
  available: true,
  // Início da experiência como dev (usado para calcular "anos de experiência").
  experienceStartYear: 2024,
  socials: {
    github: 'https://github.com/Zjohnys',
    linkedin: 'https://www.linkedin.com/in/john-lmoreira/',
    instagram: 'https://www.instagram.com/john_lmoreira/',
  },
  about: [
    'Sou Desenvolvedor de Software com experiência prática no desenvolvimento de sistemas escaláveis e interfaces de alta performance. Minha atuação é focada no ecossistema JavaScript — React, Next.js e Node.js — com base sólida em TypeScript e PHP.',
    'Meu diferencial está na convergência entre o desenvolvimento web tradicional e a Inteligência Artificial: integro APIs de LLMs e aplico engenharia de prompt, sempre com Clean Code e POO, para entregar soluções que unem performance e inteligência.',
    'Como monitor de informática, ensinei lógica de programação e robótica com projetos práticos — o que me deu comunicação técnica clara. Já a formação técnica em Finanças e o estágio em contabilidade me trazem uma visão analítica para modelar regras de negócio complexas.',
  ],
}

export const LANGUAGES = [
  { name: 'Português', level: 'Nativo' },
  { name: 'Inglês', level: 'B1 · Intermediário' },
  { name: 'Espanhol', level: 'B1 · Intermediário' },
]

export type Experience = {
  role: string
  company: string
  period: string
  location: string
  current?: boolean
  summary: string
  highlights: string[]
  tags?: string[]
}

export const EXPERIENCES: Experience[] = [
  {
    role: 'Técnico de TI',
    company: 'Indústria e Comércio de Alumínio Roque Ltda',
    period: 'Out 2026 — Atual',
    location: 'Crato, CE · Presencial',
    current: true,
    summary: 'Atuação na área de TI de uma indústria do setor de alumínio.',
    highlights: [],
  },
  {
    role: 'Desenvolvedor Full-Stack',
    company: 'Secretaria Municipal de Educação de Altaneira',
    period: 'Mar 2025 — Ago 2025',
    location: 'Altaneira, CE · Remoto',
    summary:
      'Desenvolvi o projeto "Nature Atypical: plantando inclusão e colhendo aprendizagem" para a EMEFTI 18 de Dezembro.',
    highlights: [
      'Criação de um jogo educativo para o Atendimento Educacional Especializado (AEE).',
      'Une educação ambiental e inclusão de estudantes atípicos, com foco em acessibilidade.',
      'Colaboração direta com stakeholders no levantamento de requisitos, garantindo entregas alinhadas aos objetivos pedagógicos.',
    ],
    tags: ['JavaScript', 'HTML', 'CSS', 'Acessibilidade'],
  },
  {
    role: 'Suporte Técnico em TI',
    company: 'EMEF Joaquim de Morais',
    period: 'Jan 2024 — Dez 2024',
    location: 'Altaneira, CE · Presencial',
    summary: 'Suporte técnico a usuários e manutenção do parque de equipamentos da escola.',
    highlights: [
      'Manutenção preventiva e corretiva, diagnosticando falhas e executando reparos.',
      'Instalação e testes de sistemas e equipamentos, garantindo segurança operacional.',
      'Montagem, ajuste e calibração de componentes conforme especificações técnicas.',
    ],
  },
  {
    role: 'Monitor de Laboratório de Informática',
    company: 'EMEF Joaquim Rufino de Oliveira',
    period: 'Fev 2023 — Dez 2023',
    location: 'Altaneira, CE · Presencial',
    summary: 'Aulas de informática, lógica de programação e robótica, além da gestão do laboratório.',
    highlights: [
      'Instrutor de lógica de programação e robótica, desenvolvendo o raciocínio lógico dos alunos com projetos práticos.',
      'Criação de materiais didáticos (vídeos e tutoriais) adaptados ao perfil de cada turma.',
      'Organização do ambiente e manutenção dos computadores do laboratório.',
    ],
    tags: ['Lógica de Programação', 'Robótica'],
  },
  {
    role: 'Estagiário de Contabilidade',
    company: 'J&A Contabilidade',
    period: 'Ago 2019 — Jan 2020',
    location: 'Nova Olinda, CE · Presencial',
    summary: 'Primeiro contato com sistemas de gestão e análise de dados aplicados a negócios.',
    highlights: [
      'Lançamentos contábeis em sistemas e apoio a auditorias internas.',
      'Análise de informações e processos, elaborando relatórios para apoiar decisões estratégicas.',
    ],
  },
]

export const EDUCATION = [
  {
    course: 'Análise e Desenvolvimento de Sistemas',
    degree: 'Tecnólogo (CST)',
    school: 'Centro Universitário Paraíso — UniFAP',
    period: '2021 — 2024',
    detail: 'Ênfase em Programação para Web e Desenvolvimento de Software',
  },
  {
    course: 'Técnico em Finanças',
    degree: 'Ensino Médio Integrado',
    school: 'EEEP Wellington Belém de Figueiredo',
    period: '2017 — 2019',
  },
]

export const CERTIFICATIONS: { name: string; issuer?: string; hours?: string }[] = [
  { name: 'Fullstack Developer', issuer: 'Akad', hours: '79h' },
  { name: 'Imersões em IA e Desenvolvimento Front-End e Back-End', issuer: 'Alura · Google Gemini', hours: '+40h' },
  { name: 'Banco de Dados: da modelagem à SQL com PostgreSQL', hours: '8,5h' },
  { name: 'Introdução ao .NET', hours: '2h' },
  { name: 'Inglês do Básico ao Avançado', hours: '300h' },
  { name: 'Fundamentos de Desenvolvimento Web' },
]

export type SkillGroup = {
  title: string
  description: string
  skills: string[]
}

// Os nomes devem existir em SKILL_ICONS (components/skillIcons.ts) para exibir ícone.
export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Front-end',
    description: 'Interfaces rápidas, acessíveis e responsivas.',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Vue.js', 'Tailwind CSS', 'Styled Components', 'HTML5', 'CSS3', 'Framer Motion'],
  },
  {
    title: 'Back-end',
    description: 'APIs, regras de negócio e persistência.',
    skills: ['Node.js', 'Express', 'PHP', 'PostgreSQL', 'Prisma', 'Java', 'Spring Boot', 'C#', '.NET', 'APIs REST'],
  },
  {
    title: 'IA & Eficiência',
    description: 'LLMs aplicados a produtos reais.',
    skills: ['APIs de LLMs', 'Engenharia de Prompt', 'Automação'],
  },
  {
    title: 'Ferramentas',
    description: 'Fluxo de trabalho do dia a dia.',
    skills: ['Git', 'GitHub', 'Docker', 'Vite', 'Metodologias Ágeis'],
  },
]

export type PortfolioProject = {
  id: number
  title: string
  description: string
  tags: string[]
  image: string
  github: string
  live?: string
  featured?: boolean
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 3,
    title: 'NovaStore',
    description: 'E-commerce full-stack com autenticação, catálogo, carrinho, checkout e painel de pedidos.',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'Auth.js'],
    image: '🛒',
    github: 'https://github.com/Zjohnys/e-commerce-nextjs',
    featured: true,
  },
  {
    id: 4,
    title: 'Factory Optimizer',
    description: 'Gestão de insumos e otimização da produção industrial com sugestão de produção ótima.',
    tags: ['Java', 'Spring Boot', 'Vue 3', 'H2'],
    image: '🏭',
    github: 'https://github.com/Zjohnys/factory-optimizer',
    featured: true,
  },
  {
    id: 2,
    title: 'Nature Atypical',
    description: 'Jogo educativo para o AEE que une educação ambiental e inclusão de estudantes atípicos.',
    tags: ['JavaScript', 'HTML', 'CSS', 'Acessibilidade'],
    image: '🌿',
    github: 'https://github.com/Zjohnys/Nature_Atypical_Page',
    live: 'https://zjohnys.github.io/Nature_Atypical_Page/',
  },
  {
    id: 1,
    title: 'Login React',
    description: 'Sistema de autenticação completo com front-end em React e back-end Node.js + TypeScript.',
    tags: ['React', 'Node.js', 'TypeScript', 'Auth'],
    image: '🔐',
    github: 'https://github.com/Zjohnys/Login-React',
  },
  {
    id: 6,
    title: 'NexaStock',
    description: 'Landing page com rotas, animações e tema claro/escuro persistente.',
    tags: ['React', 'TypeScript', 'Vite', 'Framer Motion'],
    image: '📈',
    github: 'https://github.com/Zjohnys/Landing-page-main',
  },
  {
    id: 5,
    title: 'Portfólio Pessoal',
    description: 'Este site: React, Tailwind e animações, com deploy automatizado via GitHub Actions.',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    image: '💼',
    github: 'https://github.com/Zjohnys/Portfolio',
    live: 'https://zjohnys.github.io/Portfolio/',
  },
]

export function getPortfolioStats() {
  const projectCount = PORTFOLIO_PROJECTS.length
  const technologyCount = new Set(SKILL_GROUPS.flatMap((group) => group.skills.map((s) => s.toLowerCase()))).size
  const yearsOfExperience = Math.max(1, new Date().getFullYear() - PROFILE.experienceStartYear)

  return { projectCount, technologyCount, yearsOfExperience }
}
