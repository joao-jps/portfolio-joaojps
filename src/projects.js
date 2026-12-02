/**
 * Catálogo de projetos exibidos no portfólio.
 * Edite esta lista para adicionar, remover ou atualizar os cartões.
 *
 * Campos obrigatórios: number, title, category, status, description,
 * stack, github e theme.
 * Temas de capa disponíveis: wine, job, bank e sushi.
 */
export const projects = [
  {
    number: '01',
    title: 'WineGuard Backend',
    category: 'Backend · FIWARE',
    status: 'Em desenvolvimento',
    description:
      'API para monitoramento de ambientes de armazenamento de vinho, conectada ao ecossistema FIWARE.',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'FIWARE'],
    github: 'https://github.com/joao-jps/wineguard-backend',
    theme: 'wine',
    idea: 'Acompanhar condições de armazenamento de vinho por meio de uma API integrada ao FIWARE.',
    challenge: 'Organizar dados de monitoramento e conectá-los a uma plataforma de contexto em tempo real.',
    result: 'Projeto em desenvolvimento, com foco na integração entre serviços e dados do ambiente.',
    practiced: ['APIs REST', 'Integração FIWARE', 'Java e Spring', 'Persistência de dados'],
  },
  {
    number: '02',
    title: 'JobTrack API',
    category: 'Backend · REST API',
    status: 'Em desenvolvimento',
    description:
      'API para acompanhar candidaturas a vagas e organizar as etapas do processo seletivo.',
    stack: ['Java', 'Spring Boot', 'PostgreSQL'],
    github: 'https://github.com/joao-jps/jobtrack-api',
    theme: 'job',
    idea: 'Reunir em um só lugar as candidaturas feitas e o andamento de cada oportunidade.',
    challenge: 'Modelar etapas e regras de negócio para que o acompanhamento continue claro e consistente.',
    result: 'API em desenvolvimento para praticar conceitos de aplicações web e integração entre sistemas.',
    practiced: ['Spring Boot', 'Segurança', 'Contratos de API', 'Regras de negócio'],
  },
  {
    number: '03',
    title: 'Spring Bank',
    category: 'Backend · Finanças',
    status: 'Em desenvolvimento',
    description:
      'MVP de dashboard bancário com contas, depósitos, saques e transferências.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'AWS', 'Docker'],
    github: 'https://github.com/joao-jps/Spring-Bank',
    theme: 'bank',
    idea: 'Criar um MVP de dashboard bancário com contas e operações financeiras básicas.',
    challenge: 'Representar depósitos, saques e transferências com validações e persistência coerentes.',
    result: 'MVP em desenvolvimento, com endpoints e regras de negócio sendo construídos em Spring Boot.',
    practiced: ['Java', 'Spring Boot', 'API REST', 'MySQL', 'AWS', 'Docker'],
  },
  {
    number: '04',
    title: 'Restaurante Japonês',
    category: 'Frontend · Projeto acadêmico',
    status: 'Concluído',
    description:
      'Experiência digital para uma loja de sushi, desenvolvida em equipe na Smartech.',
    stack: ['React', 'Vite', 'Tailwind CSS'],
    github: 'https://github.com/Smartech-Fiap/CP5-Restaurante_Japones',
    theme: 'sushi',
    idea: 'Criar uma experiência digital para apresentar o restaurante e seus produtos.',
    challenge: 'Estruturar a navegação e a apresentação visual de forma simples para quem visita a página.',
    result: 'Projeto acadêmico concluído em equipe na Smartech.',
    practiced: ['React', 'Vite', 'Tailwind CSS', 'Colaboração em equipe'],
  },
]
