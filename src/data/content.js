const asset = (file) => `assets/${encodeURIComponent(file)}`;

export const content = {
  nav: [
    { id: 'inicio', label: 'Início' },
    { id: 'sobre', label: 'Sobre' },
    { id: 'tecnologias', label: 'Stack' },
    { id: 'experiencia', label: 'Experiência' },
    { id: 'projetos', label: 'Projetos' },
    { id: 'live', label: 'Live' },
    { id: 'contato', label: 'Contato' },
  ],
  // Fonte única do GitHub em todo o site.
  //
  // A conta antiga (devkassio) foi banida em 2026 e os repositórios se perderam.
  // Esta é a conta que sobrou. Tudo aqui vem da API do GitHub em tempo real —
  // não voltar a chumbar números fixos, foi o que deixou o site anunciando
  // "58 repos" de uma conta que não existe mais.
  //
  // A superfície visual liga sozinha quando houver repositório público: enquanto
  // a conta estiver vazia, o bloco de estatísticas e o card de atividade ficam
  // escondidos em vez de exibir uma fileira de zeros.
  github: {
    username: 'kassiobarrosdev',
    profile: null,
    totalStars: null,
    projectCount: null,
    languages: [],
  },
  hero: {
    eyebrow: 'Full Stack Developer · High Performance',
    title: 'Kássio Barros',
    subtitle: 'Software Developer',
    headline: 'Front-End Developer | JavaScript, TypeScript & Node.js',
    description:
      'Desenvolvedor em evolução contínua, movido por propósito, disciplina e crescimento técnico diário. Construo aplicações web modernas com foco em performance, código limpo e experiência do usuário.',
    availability: 'Disponível para novos projetos',
    ctaPrimary: { label: 'Ver projetos', href: '#projetos' },
    ctaSecondary: { label: 'Falar comigo', href: '#contato' },
    image: asset('devkassiorp.jpeg'),
    imageAlt: 'Kássio Barros em retrato profissional',
  },
  // `stats` foi removido: não era consumido por nenhum componente e ainda
  // anunciava "58 repos públicos" e "GitHub desde 2025" de uma conta banida.
  about: {
    title: 'Sobre mim',
    description:
      'Desenvolvedor Front-End em evolução contínua, movido por propósito, disciplina e crescimento técnico diário. Focado em JavaScript avançado, TypeScript, React e Node.js.',
    paragraphs: [
      'Construí minha base em HTML, CSS e JavaScript no DevClub, onde descobri o poder de transformar lógica, design e intenção em aplicações reais, desenvolvendo mentalidade de alta performance e estudo contínuo.',
      'Venho ampliando minhas competências no ecossistema moderno: React, TypeScript, Next.js, Node.js, Express, MongoDB e padrões de arquitetura que tornam o código limpo, organizado e escalável.',
      'Atuei como Front-End Developer na davinTI Soluções em Tecnologia, em ambiente corporativo de alto nível, construindo interfaces sobre o framework proprietário Vitruvio e convivendo de perto com uma stack enterprise. Hoje sigo desenvolvendo como freelancer.',
    ],
    bullets: [
      'JavaScript Avançado: Closures, Promises, Async/Await, Event Loop, Design Patterns',
      'TypeScript: Tipagem estática, Generics, Interfaces, Type Guards',
      'React Ecosystem: Hooks, Context API, React Query, Zustand, Next.js',
      'Node.js & Backend: Express, Fastify, NestJS, Prisma, REST APIs',
      'Arquitetura: Clean Code, SOLID, DRY, componentização modular',
    ],
    image: asset('kassio4.jpg'),
    imageAlt: 'Kássio Barros em foto de perfil',
  },
  values: [
    {
      icon: '⚡',
      title: 'Performance First',
      description:
        'Core Web Vitals otimizados. LCP < 2.5s, FID < 100ms, CLS < 0.1. Zero compromisso.',
    },
    {
      icon: '🎯',
      title: 'Clean Code',
      description: 'Código auto-documentado, princípios SOLID, DRY e arquitetura escalável.',
    },
    {
      icon: '🚀',
      title: 'Evolução Contínua',
      description: 'Estudo diário para elevar repertório, refinar lógica e maturidade técnica.',
    },
    {
      icon: '🔧',
      title: 'Problem Solving',
      description: 'Soluções orientadas a resultados com precisão técnica e visão de produto.',
    },
  ],
  experiences: [
    {
      id: 'davinti',
      company: 'davinTI Soluções em Tecnologia',
      role: 'Front-End Developer',
      type: 'Full-time',
      period: 'Dez 2025 - Abr 2026',
      startDate: '2025',
      endDate: '2026',
      location: 'Ribeirão Preto, SP',
      website: 'https://davinti.com.br',
      summary:
        'Desenvolvimento front-end de sistemas corporativos construídos sobre o framework proprietário Vitruvio, conectando as regras de negócio do cliente às interfaces usadas no dia a dia.',
      highlights: [
        'Desenvolvimento e atualização de rotinas front-end e integração com serviços back-end',
        'Interfaces responsivas seguindo padrões de UI/UX e diretrizes técnicas internas',
        'Análise, testes funcionais e correção de bugs para garantir estabilidade',
        'Documentação detalhada das entregas para sustentação e evolução futura',
        'Colaboração em equipe ágil com foco em entregas contínuas',
        'Trilha técnica interna com Java, SQL, PL/SQL, Oracle, PostgreSQL e BPM/BPMN',
      ],
      stack: ['JavaScript', 'UI/UX', 'Vitruvio', 'SQL', 'PL/SQL', 'BPM/BPMN'],
      logo: asset('davinti-logo.jpg'),
      achievements: [
        { metric: 'Atuação', value: 'Front-End' },
        { metric: 'Contexto', value: 'Enterprise' },
        { metric: 'Framework', value: 'Vitruvio' },
      ],
    },
    {
      id: 'freelance',
      company: 'Freelance Developer',
      role: 'Full Stack Developer',
      type: 'Autônomo',
      period: 'Abr 2025 - Atual',
      startDate: '2025',
      location: 'Remoto',
      summary:
        'Desenvolvimento de aplicações web modernas e responsivas para clientes diversos, com foco em performance, UX e código escalável.',
      highlights: [
        'Criação de aplicações Full Stack com React, Node.js e MongoDB',
        'Desenvolvimento de interfaces modernas com TypeScript e Next.js',
        'Implementação de APIs RESTful escaláveis com Express e Fastify',
        'Integração com serviços externos e sistemas de pagamento',
        'Deploy e configuração de ambientes com Docker e Vercel',
        'Consultoria técnica e mentoria para desenvolvedores iniciantes',
      ],
      stack: [
        'React',
        'TypeScript',
        'Next.js',
        'Node.js',
        'Express',
        'MongoDB',
        'Prisma',
        'Docker',
      ],
      achievements: [
        { metric: 'Projetos', value: '10+' },
        { metric: 'Clientes', value: 'Satisfeitos' },
        { metric: 'Stack', value: 'Full Stack' },
      ],
    },
  ],
  skills: {
    title: 'Stack Tecnológica',
    description:
      'Tecnologias que domino para construir aplicações robustas, escaláveis e de alto desempenho.',
    categories: [
      {
        icon: '🎨',
        title: 'Frontend Development',
        description: 'Interfaces modernas, responsivas e acessíveis',
        items: [
          { name: 'JavaScript', level: 90, highlight: true },
          { name: 'TypeScript', level: 85, highlight: true },
          { name: 'React.js', level: 88, highlight: true },
          { name: 'Next.js', level: 80 },
          { name: 'HTML5', level: 95 },
          { name: 'CSS3 / Tailwind', level: 90 },
        ],
      },
      {
        icon: '⚙️',
        title: 'Backend Development',
        description: 'APIs escaláveis e arquiteturas robustas',
        items: [
          { name: 'Java', level: 78, highlight: true },
          { name: 'Node.js', level: 85, highlight: true },
          { name: 'Express', level: 82 },
          { name: 'Fastify', level: 75 },
          { name: 'NestJS', level: 70 },
          { name: 'Prisma', level: 78 },
          { name: 'REST APIs', level: 88 },
        ],
      },
      {
        icon: '🗄️',
        title: 'Database & Storage',
        description: 'Banco de dados relacionais e NoSQL',
        items: [
          { name: 'MongoDB', level: 80 },
          { name: 'PostgreSQL', level: 75 },
          { name: 'MySQL', level: 72 },
          { name: 'Firebase', level: 70 },
          { name: 'SQL / PL/SQL', level: 75 },
          { name: 'Oracle', level: 68 },
        ],
      },
      {
        icon: '🛠️',
        title: 'DevOps & Tools',
        description: 'Ferramentas e práticas modernas',
        items: [
          { name: 'Git / GitHub', level: 90 },
          { name: 'Docker', level: 72 },
          { name: 'Vercel', level: 85 },
          { name: 'Vite', level: 88 },
          { name: 'ESLint / Biome', level: 85 },
          { name: 'VS Code', level: 95 },
        ],
      },
    ],
    methodologies: [
      { name: 'Clean Code', icon: 'clean-code' },
      { name: 'SOLID', icon: 'solid' },
      { name: 'Agile / Scrum', icon: 'agile' },
      { name: 'Git Flow', icon: 'git-flow' },
      { name: 'Code Review', icon: 'code-review' },
      { name: 'TDD', icon: 'tdd' },
    ],
  },
  projects: [
    {
      title: 'Code Barber',
      description:
        'Agenda online para barbearias. Simule uma reserva pelo celular, troque de profissional e veja como um atendimento atualiza o caixa da equipe.',
      year: '2026',
      category: 'Full Stack',
      tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma'],
      image: asset('code-barber.png'),
      links: {
        demo: 'https://code-barber-loja.up.railway.app/code-barber?utm_source=portfolio&utm_medium=referral',
      },
    },
    {
      title: 'DevBurger',
      description:
        'Sistema full-stack de gerenciamento de pedidos com painel administrativo completo, autenticação JWT, carrinho de compras e integração de pagamentos. Arquitetura REST API escalável.',
      year: '2025',
      category: 'Full Stack',
      tags: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT', 'Prisma'],
      image: asset('devburger-interface.png'),
      featured: true,
      links: null,
    },
    {
      title: 'DevMovies',
      description:
        'Plataforma interativa de filmes com integração de API externa (TMDb), busca em tempo real, sistema de favoritos e interface responsiva com design moderno e UX otimizada.',
      year: '2025',
      category: 'Frontend',
      tags: ['JavaScript', 'HTML5', 'CSS3', 'TMDb API', 'LocalStorage'],
      image: asset('dev-movies.png'),
      featured: true,
      links: null,
    },
    {
      title: 'FP Carros Selection',
      description:
        'Sistema de seleção dinâmica com troca de cores, imagens e backgrounds usando JavaScript puro. Demonstração de manipulação avançada do DOM.',
      year: '2025',
      category: 'Frontend',
      tags: ['JavaScript', 'DOM API', 'CSS3', 'UX'],
      image: asset('FP-SELLECTION.png'),
      links: null,
    },
    {
      title: 'Portfolio Kássio',
      description:
        'Este portfólio, construído com React e Vite: foco absoluto em performance, design system consistente e código limpo.',
      year: '2026',
      category: 'Full Stack',
      tags: ['React', 'Vite', 'CSS3', 'Design System'],
      image: asset('portfolio-kassio.jpg'),
      featured: true,
      links: {
        demo: 'https://kassiobarros.com',
      },
    },
    {
      title: 'Barbearia RP',
      description:
        'Website futurista com identidade visual marcante, animações suaves e navegação fluida. Foco em UI/UX premium.',
      year: '2025',
      category: 'Design',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX'],
      image: asset('barbearia.png'),
      links: null,
    },
    {
      title: 'DevStore',
      description:
        'E-commerce moderno com foco em UI/UX, responsividade impecável e arquitetura de componentes.',
      year: '2025',
      category: 'Frontend',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'],
      image: asset('DevStore.png'),
      links: null,
    },
  ],
  certificates: [
    {
      title: 'JavaScript Avançado',
      issuer: 'DevClub',
      year: '2025',
      image: asset('Certificado-JsAvançado.png'),
      featured: true,
    },
    {
      title: 'React',
      issuer: 'DevClub',
      year: '2025',
      image: asset('Certificado - React.png'),
      featured: true,
    },
    {
      title: 'Node.js',
      issuer: 'DevClub',
      year: '2025',
      image: asset('Certificado- nodeJS.png'),
      featured: true,
    },
    {
      title: 'UX & Design Thinking',
      issuer: 'Udemy',
      year: '2023',
      image: asset('UX-Design-Thinking.pdf'),
      isPdf: true,
    },
    {
      title: 'BPMN + BPMA + SCRUM',
      issuer: 'Udemy',
      year: '2023',
      image: asset('BPMN-BPMA-SCRUM.pdf'),
      isPdf: true,
    },
    {
      title: 'Banco de Dados Oracle e PL/SQL',
      issuer: 'Udemy',
      year: '2021',
      image: asset('Certificado_BD-Oracle e Pl-SQL.pdf'),
      isPdf: true,
    },
    {
      title: 'GitHub Copilot',
      issuer: 'Dio',
      year: '2025',
      image: asset('GithubCopilot.pdf'),
      isPdf: true,
      featured: true,
    },
    {
      title: 'Mapeamento de Processos com Bizagi',
      issuer: 'Udemy',
      year: '2019',
      image: asset('MapeamentoDeProcessosComBizagi.pdf'),
      isPdf: true,
    },
    {
      title: 'IA para Todos',
      issuer: 'Udemy',
      year: '2025',
      image: asset('Ia para todos - certificado.pdf'),
      isPdf: true,
    },
    {
      title: 'JavaScript Fundamental',
      issuer: 'DevClub',
      year: '2025',
      image: asset('certificado-javascript.jpg'),
    },
    {
      title: 'CSS Avançado',
      issuer: 'DevClub',
      year: '2025',
      image: asset('Certificado-CssAvançado .png'),
    },
    {
      title: 'HTML5 & CSS3',
      issuer: 'DevClub',
      year: '2025',
      image: asset('certificado-html-css.jpg'),
    },
    {
      title: 'Evento Nike',
      issuer: 'DevClub',
      year: '2025',
      image: asset('certificado-nike.jpg'),
    },
  ],
  contact: {
    title: 'Vamos construir algo incrível juntos',
    description:
      'Estou sempre aberto para discutir projetos, oportunidades profissionais e colaborações.',
    availability: ['Projetos freelance', 'Consultorias técnicas', 'Colaborações profissionais'],
    email: 'kassioxis@icloud.com',
    phone: '+55 16 99216-2921',
    linkedin: 'https://linkedin.com/in/kassiobarros',
    github: 'https://github.com/kassiobarrosdev',
    resume: asset('CV - Kássio Barros - Full Stack.pdf'),
    location: 'Ribeirão Preto, SP',
  },
};
