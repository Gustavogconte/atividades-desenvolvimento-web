export type Usuario = {
  id: number;
  nome: string;
  email: string;
  cargo: string;
  area: string;
  cidade: string;
  desde: number;
  bio: string;
  habilidades: string[];
};

// dados mockados, no lugar de uma API de verdade
export const usuariosMock: Usuario[] = [
  {
    id: 1,
    nome: "Ana Souza",
    email: "ana@email.com",
    cargo: "Desenvolvedora Front-end",
    area: "Front-end",
    cidade: "Curitiba, PR",
    desde: 2021,
    bio: "Cuida das telas do sistema e da parte de acessibilidade. Gosta de deixar tudo funcionando bem no celular.",
    habilidades: ["React", "Next.js", "Tailwind", "Acessibilidade"],
  },
  {
    id: 2,
    nome: "Carlos Lima",
    email: "carlos@email.com",
    cargo: "Desenvolvedor Back-end",
    area: "Back-end",
    cidade: "Toledo, PR",
    desde: 2020,
    bio: "Responsável pelas APIs e pelo banco de dados. Sempre escreve os testes antes de subir para produção.",
    habilidades: ["NestJS", "PostgreSQL", "TypeORM", "Docker"],
  },
  {
    id: 3,
    nome: "Beatriz Rocha",
    email: "beatriz@email.com",
    cargo: "Designer de Interface",
    area: "Design",
    cidade: "Maringá, PR",
    desde: 2022,
    bio: "Desenha as telas antes de virarem código e organiza a biblioteca de componentes do time.",
    habilidades: ["Figma", "Design System", "Prototipação"],
  },
  {
    id: 4,
    nome: "Diego Martins",
    email: "diego@email.com",
    cargo: "Analista de Dados",
    area: "Dados",
    cidade: "Cascavel, PR",
    desde: 2019,
    bio: "Monta os painéis de indicadores e ajuda o time a decidir as prioridades olhando para os números.",
    habilidades: ["Python", "SQL", "Power BI"],
  },
  {
    id: 5,
    nome: "Eduarda Alves",
    email: "eduarda@email.com",
    cargo: "Desenvolvedora Mobile",
    area: "Mobile",
    cidade: "Londrina, PR",
    desde: 2023,
    bio: "Faz o aplicativo do sistema para Android e iOS, usando a mesma API do site.",
    habilidades: ["React Native", "Expo", "TypeScript"],
  },
  {
    id: 6,
    nome: "Felipe Costa",
    email: "felipe@email.com",
    cargo: "Desenvolvedor Back-end",
    area: "Back-end",
    cidade: "Foz do Iguaçu, PR",
    desde: 2021,
    bio: "Cuida da autenticação e da segurança das rotas da API.",
    habilidades: ["Node.js", "JWT", "Redis"],
  },
  {
    id: 7,
    nome: "Gabriela Nunes",
    email: "gabriela@email.com",
    cargo: "Desenvolvedora Front-end",
    area: "Front-end",
    cidade: "Pato Branco, PR",
    desde: 2024,
    bio: "Entrou no time pelo estágio e hoje cuida do painel administrativo.",
    habilidades: ["React", "TypeScript", "Zod"],
  },
  {
    id: 8,
    nome: "Henrique Duarte",
    email: "henrique@email.com",
    cargo: "Engenheiro de Dados",
    area: "Dados",
    cidade: "Medianeira, PR",
    desde: 2020,
    bio: "Monta as rotinas que juntam os dados de todos os sistemas em um lugar só.",
    habilidades: ["Python", "Airflow", "PostgreSQL"],
  },
  {
    id: 9,
    nome: "Isabela Ferreira",
    email: "isabela@email.com",
    cargo: "Designer de Produto",
    area: "Design",
    cidade: "Ponta Grossa, PR",
    desde: 2022,
    bio: "Conversa com os usuários, faz as pesquisas e transforma o que ouviu em melhorias no sistema.",
    habilidades: ["Pesquisa com usuários", "Figma", "UX Writing"],
  },
  {
    id: 10,
    nome: "João Pedro Ramos",
    email: "joao@email.com",
    cargo: "Desenvolvedor Mobile",
    area: "Mobile",
    cidade: "Guarapuava, PR",
    desde: 2023,
    bio: "Cuida das notificações e do modo offline do aplicativo.",
    habilidades: ["Flutter", "Firebase", "Kotlin"],
  },
];

// cor de cada área, usada no avatar e nas etiquetas
export const coresArea: Record<string, { avatar: string; etiqueta: string }> = {
  "Front-end": { avatar: "from-sky-400 to-blue-600", etiqueta: "bg-sky-50 text-sky-700 ring-sky-200" },
  "Back-end": { avatar: "from-emerald-400 to-teal-600", etiqueta: "bg-emerald-50 text-emerald-700 ring-emerald-200" },
  Design: { avatar: "from-pink-400 to-rose-600", etiqueta: "bg-rose-50 text-rose-700 ring-rose-200" },
  Dados: { avatar: "from-amber-400 to-orange-600", etiqueta: "bg-amber-50 text-amber-700 ring-amber-200" },
  Mobile: { avatar: "from-violet-400 to-purple-600", etiqueta: "bg-violet-50 text-violet-700 ring-violet-200" },
};

export const areas = ["Front-end", "Back-end", "Design", "Dados", "Mobile"];
