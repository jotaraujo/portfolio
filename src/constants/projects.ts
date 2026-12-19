import type { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'gitprofile',
    title: 'GitProfile',
    subtitle: 'Plataforma de triagem de candidatos no GitHub',
    img: '/projects/gitprofile.png',
    category: 'personal',
    overview:
      'Recrutadores avaliam devs pelo perfil público, mas o GitHub não foi feito para triar — comparar candidatos vira um trabalho manual de abas abertas.',
    result:
      'Automatizo isso com auth de dois papéis, triagem por requisitos dinâmicos e comparação de stacks — no mesmo padrão de todo projeto: TypeScript strict sem erros, Conventional Commits e documentação do PRD ao DESIGN. É esse rigor que sustenta os 99/100/100 do Lighthouse, com o app em produção na Vercel.',
    featured: true,
    tags: ['React', 'TypeScript', 'Zustand', 'TanStack Query', 'Zod', 'Vitest', 'Supabase'],
    demoUrl: 'https://git-profile-lemon.vercel.app/',
    githubUrl: 'https://github.com/jotaraujo/GitProfile',
  },
  {
    id: 'tcg-market',
    title: 'TCG Market',
    subtitle: 'Catálogo e preços de cartas de Yu-Gi-Oh!',
    img: '/projects/tcgmarket.png',
    category: 'personal',
    overview:
      'Consulta de cartas, banlist, coleções e histórico de preços em dólar ou real, com login e lista de favoritas por usuário. O catálogo vem da YGOPRODECK e os preços da JustTCG — duas APIs com contratos diferentes e cota diária de 100 requisições no plano gratuito.',
    result:
      'Para as duas APIs conversarem, adicionei um backend em Express que orquestra as fontes e devolve um contrato único ao front: se o catálogo falha, a requisição falha; se o preço falha, vira um status e a carta continua abrindo. Cache de 6h por carta protege a cota e a chave da JustTCG fica só no servidor. Resultado: 7 endpoints, 12 rotas no front, 104 arquivos de teste (900+ casos, com RLS testada em SQL) e mais de 230 commits.',
    featured: false,
    tags: ['React', 'TypeScript', 'Express', 'Prisma', 'TanStack Query', 'Supabase', 'Vitest'],
    demoUrl: 'https://tcg-market-six.vercel.app/marketplace',
    githubUrl: 'https://github.com/jotaraujo/tcg-market',
  },
  {
    id: '5dimensoesdosono',
    title: '5 Dimensões do Sono',
    subtitle: 'Landing Page Institucional',
    img: '/projects/5dimensoes.jpg',
    category: 'freelance',
    overview:
      'Desenvolvimento da landing page de vendas do curso "5 Dimensões do Sono". O projeto foca em ajudar mães a estruturarem a rotina noturna de seus filhos, promovendo um desenvolvimento mais saudável.',
    result:
      'O design precisava transmitir confiança e tranquilidade. Construí uma interface de alta performance com animações iterativas via GSAP, garantindo uma jornada de conversão fluida, semântica e focada na excelência da experiência mobile (90%+ de acesso do público materno).',
    featured: false,
    tags: ['React', 'TailwindCSS', 'GSAP'],
    demoUrl: 'https://www.5dimensoesdosono.com.br/',
    githubUrl: 'https://github.com/jotaraujo/5_dimensoes_do_sono',
  },
];
