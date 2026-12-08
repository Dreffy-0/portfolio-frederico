const projects = [
  {
    id: 1,
    titulo: "Hortifood — Sistema Full Stack",
    categoriaLabel: "Full Stack · SQL",
    categorias: ["dados", "web"],
    descricao:
      "Projeto final da disciplina de Programação para Web com API REST, autenticação JWT, banco relacional SQLite via TypeORM e interface em React.",
    tecnologias: ["TypeScript", "NestJS", "SQLite", "TypeORM", "React"],
    repoUrl: "https://github.com/Dreffy-0/hortifood_projetoFInal",
    demoUrl: null,
  },
  {
    id: 2,
    titulo: "Lista de Compras Mobile",
    categoriaLabel: "Mobile · TypeScript",
    categorias: ["web"],
    descricao:
      "Aplicativo mobile em React Native e Expo com gerenciamento de itens, marcação de comprados/pendentes, busca, filtros e contadores em tempo real.",
    tecnologias: ["TypeScript", "React Native", "Expo"],
    repoUrl: "https://github.com/Dreffy-0/lista-de-compras",
    demoUrl: null,
  },
  {
    id: 3,
    titulo: "SpaceApp — Galeria Espacial",
    categoriaLabel: "Front-end · React",
    categorias: ["web"],
    descricao:
      "Aplicação web interativa de galeria de imagens espaciais com componentização em React, Vite e estilização modular com Styled-Components.",
    tecnologias: ["JavaScript", "React", "Vite", "Styled-Components"],
    repoUrl: "https://github.com/Dreffy-0/SpaceApp",
    demoUrl: "https://space-app-plum.vercel.app/",
  },
  {
    id: 4,
    titulo: "Banco Alpha",
    categoriaLabel: "Back-end · Java",
    categorias: ["backend"],
    descricao:
      "Sistema de gerenciamento de conta bancária desenvolvido em Java, aplicando lógica de programação e fundamentos de orientação a objetos.",
    tecnologias: ["Java", "POO"],
    repoUrl: "https://github.com/Dreffy-0/bancoAlpha",
    demoUrl: null,
  },
  {
    id: 5,
    titulo: "TodoApp em Python",
    categoriaLabel: "Aplicação · Python",
    categorias: ["backend"],
    descricao:
      "Aplicação prática de gerenciamento de tarefas desenvolvida em Python para a disciplina de Novas Tecnologias.",
    tecnologias: ["Python"],
    repoUrl: "https://github.com/Dreffy-0/TodoApp",
    demoUrl: null,
  },
  {
    id: 6,
    titulo: "E-commerce — Testes Unitários & CI/CD",
    categoriaLabel: "QA · JUnit 5 · CI/CD",
    categorias: ["qa", "dados"],
    descricao:
      "Aplicação Java com Maven e MySQL estruturada com 7 testes unitários em JUnit 5 (relatórios Surefire XML) e pipeline automatizado de CI/CD no GitLab (build, test e deploy).",
    tecnologias: ["Java", "JUnit 5", "Maven", "MySQL", "GitLab CI/CD"],
    repoUrl: "https://gitlab.com/Dreffy-0/projeto-ecommerce",
    demoUrl: null,
  },
  {
    id: 7,
    titulo: "QA Portfolio Suite — API & Automação E2E",
    categoriaLabel: "QA · Playwright · CI",
    categorias: ["qa"],
    descricao:
      "Suíte completa de QA com casos de teste em BDD/Gherkin, relatório de bug padrão Jira, API REST local em Node.js, 15 testes automatizados (API + E2E com Playwright) e CI no GitHub Actions.",
    tecnologias: [
      "Playwright",
      "JavaScript",
      "API REST",
      "BDD/Gherkin",
      "GitHub Actions",
    ],
    repoUrl: "https://github.com/Dreffy-0/qa-portfolio-suite",
    demoUrl: "https://github.com/Dreffy-0/qa-portfolio-suite/actions",
  },
];
