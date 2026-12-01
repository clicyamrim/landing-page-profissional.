export const perfil = {
  nome: "Clicya Bianca Amorim Xavier",
  nomeCurto: "Clicya Xavier",
  titulo: "Técnico em Informática",
  frase: "Olá! Sou Clicya Bianca, estudante do curso Técnico Integrado em Informática no Instituto Federal do Rio Grande do Norte (IFRN).",
  foto: "/foto.jpg",
  fotoAlt: "Retrato de Clicya ao ar livre, com cabelo cacheado escuro.",
  cidade: "Antônio Martins, RN",
  ano: 2026,
  sobre:
    "Sou estudante do curso Técnico Integrado em Informática do Instituto Federal do Rio Grande do Norte (IFRN), Campus Pau dos Ferros, onde iniciei minha formação em 2024. Ao longo dessa trajetória, venho desenvolvendo conhecimentos na área de tecnologia, especialmente em desenvolvimento web, criação de interfaces e elaboração de projetos digitais. Minha formação também é marcada pela participação em iniciativas estudantis e projetos interdisciplinares, experiências que contribuíram para desenvolver minha comunicação, criatividade, autonomia, pensamento crítico e capacidade de trabalhar em equipe.",
};

export const menu = [
  { id: 1, texto: "Sobre", href: "#sobre" },
  { id: 2, texto: "Serviços", href: "#servicos" },
  { id: 3, texto: "Habilidades", href: "#habilidades" },
  { id: 4, texto: "Projetos", href: "#projetos" },
  { id: 5, texto: "Trajetória", href: "#trajetoria" },
  { id: 6, texto: "Contato", href: "#contato" },
];

export const servicos = [
  { id: 1, nome: "Criação de sites", descricao: "Páginas simples, rápidas e que funcionam bem no celular." },
  { id: 2, nome: "Manutenção de computadores", descricao: "Limpeza, formatação, instalação de programas e upgrades." },
  { id: 3, nome: "Redes", descricao: "Configuração de Wi-Fi, roteadores e cabeamento básico." },
  { id: 4, nome: "Suporte técnico", descricao: "Ajuda com programas, dispositivos e dúvidas do dia a dia." },
];

export const habilidades = [
  { id: 1, grupo: "Desenvolvimento", itens: ["HTML", "CSS", "JavaScript", "React", "Python"] },
  { id: 2, grupo: "Infraestrutura", itens: ["Redes de computadores", "Manutenção de PCs", "Sistemas operacionais"] },
  { id: 3, grupo: "Ferramentas", itens: ["Git", "GitHub", "VS Code", "Vite", "Vercel"] },
  { id: 4, grupo: "Comportamentais", itens: ["Trabalho em equipe", "Comunicação", "Criatividade", "Autonomia", "Pensamento crítico"] },
];

export const projetos = [

  {
    id: 1,
    nome: "Filme App",
    descricao: "Aplicativo em JavaScript para consultar e exibir filmes.",
    tecnologias: ["JavaScript", "React"],
    github: "https://github.com/clicyamrim/filmeApp",
    online: null,
  },
  {
    id: 2,
    nome: "Lista de Usuários",
    descricao: "Atividade prática que exibe uma lista de usuários na tela usando .map().",
    tecnologias: ["JavaScript", "React"],
    github: "https://github.com/clicyamrim/Atividade-Pr-tica-Projeto-lista-users",
    online: null,
  },
  {
    id: 3,
    nome: "Lista de Estados",
    descricao: "Projeto que lista os estados do Brasil a partir de dados organizados em arrays.",
    tecnologias: ["JavaScript", "React"],
    github: "https://github.com/clicyamrim/-Projeto-Lista-de-Estados",
    online: null,
  },
];

export const trajetoria = [
  { id: 1, etapa: "Início do curso", texto: "Entrada no Técnico Integrado em Informática do IFRN, Campus Pau dos Ferros, em 2024.", link: null },
  { id: 2, etapa: "Primeiros projetos", texto: "Primeiros programas em Python e introdução à programação.", link: "https://github.com/clicyamrim/primeiro-rep." },
  { id: 3, etapa: "Projeto Integrador", texto: "Em andamento: Brasil em Cena, desenvolvido em equipe.", link: "https://github.com/clicyamrim/Brasil-em-Cena" },
  { id: 4, etapa: "Próximos passos", texto: "Concluir o curso e desenvolver minha carreira na área de tecnologia.", link: null },
];

export const contatos = [
  { id: 1, nome: "E-mail", href: "mailto:clicya.amorim@escolar.ifrn.edu.br", texto: "clicya.amorim@escolar.ifrn.edu.br" },
  { id: 2, nome: "GitHub", href: "https://github.com/clicyamrim", texto: "github.com/clicyamrim" },
];