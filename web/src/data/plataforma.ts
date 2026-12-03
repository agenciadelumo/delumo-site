// Conteúdo da página /plataformadelumo e do banner da página inicial.
// Telas: plataforma real da Incerti Automotivos (prints em /media/plataforma/).
// Simulador: Atacadão das Baterias, unidade da Incerti (arquivos em /apresentacao/).

export const plataformaWhatsapp = `https://wa.me/5554981302517?text=${encodeURIComponent('Olá, equipe Delumo! Quero conhecer a Plataforma de Treinamentos Delumo.')}`;

export const plataformaVideo = {
  src: '/media/plataforma/plataforma-delumo-incerti.mp4',
  poster: '/media/plataforma/plataforma-delumo-incerti-poster.jpg',
  title: 'A plataforma em uso na Incerti Automotivos',
  duration: '5 min',
};

/** A fórmula do treinamento: teoria + prática + certificação = profissional pronto. */
export const formula = [
  { icon: 'MonitorPlay', label: 'Teoria interativa', text: 'Videoaulas curtas, materiais de apoio e trilhas por função.' },
  { icon: 'Glasses', label: 'Prática imersiva', text: 'O procedimento repetido no simulador técnico, sem risco.' },
  { icon: 'BadgeCheck', label: 'Certificação', text: 'Provas interativas e certificado com validação online.' },
];

export const journey = [
  {
    title: 'Faz o curso teórico',
    text: 'Videoaulas curtas, materiais de apoio e o tutor com IA para tirar dúvidas na hora. Os cursos ficam organizados em trilhas por função, setor ou unidade, e o colaborador estuda no próprio ritmo.',
    image: '/media/plataforma/aula.webp', alt: 'Aula em vídeo do curso Viscosidade na plataforma da Incerti Automotivos, com o conteúdo do curso ao lado',
  },
  {
    title: 'Responde às provas interativas',
    text: 'Quiz de fixação no fim de cada curso e prova final com nota mínima, perguntas embaralhadas e tentativas definidas pela empresa. Se a nota não alcança, as aulas podem voltar para revisão antes de uma nova tentativa.',
    image: '/media/plataforma/admin-avaliacao.webp', alt: 'Montagem de um quiz no painel da plataforma, com perguntas, alternativas e configurações de nota mínima',
  },
  {
    title: 'Coloca em prática no simulador',
    text: 'No simulador técnico imersivo da Delumo, o colaborador entra em um ambiente fiel ao da empresa e executa o procedimento passo a passo, com pontuação e feedback a cada etapa. Erra no virtual para acertar no real.',
    image: '/apresentacao/atacadao-oficina.jpg', alt: 'Simulador do Atacadão das Baterias: mão virtual diante de um carro na oficina, com a ação Abrir capô e o placar de estações',
  },
  {
    title: 'Recebe o certificado',
    text: 'Emitido só quando tudo foi concluído: aulas, avaliações e prática. Com carga horária, aproveitamento na avaliação final, conteúdo programático no verso e código de verificação.',
    image: '/media/plataforma/admin-certificado.webp', alt: 'Modelo do certificado de conclusão da Incerti Automotivos',
  },
];

export const immersivePoints = [
  ['Building2', 'Ambiente fiel', 'O cenário da empresa recriado para o treinamento.'],
  ['Hand', 'Aplicação e manuseio', 'Produtos e serviços usados na prática, passo a passo.'],
  ['MousePointerClick', 'Interação', 'O colaborador faz, escolhe e recebe resposta.'],
  ['Palette', 'Alta personalização', 'Processos, linguagem e marca da própria empresa.'],
  ['ShieldCheck', 'Prática sem risco', 'Erra no virtual para acertar no real.'],
  ['Gauge', 'Avaliação na hora', 'Pontuação e feedback a cada etapa.'],
] as const;

export const immersiveModes = [
  ['Glasses', 'Óculos VR', 'Meta Quest'],
  ['Webcam', 'Webcam', 'Sentado ou de pé'],
  ['Laptop', 'Computador', 'Mouse e teclado'],
] as const;

export const featureGroups = [
  {
    title: 'Para o colaborador',
    items: [
      ['Clapperboard', 'Catálogo no estilo streaming', 'Cursos por categoria, destaques, “continuar assistindo” e Minha lista.'],
      ['Map', 'Trilhas gamificadas em mapa', 'Etapas em sequência, missões que valem XP e medalha no fim do caminho.'],
      ['Trophy', 'Gamificação e recompensas', 'XP, níveis, conquistas, ranking e loja de prêmios trocados por pontos.'],
      ['Bot', 'Tutor com IA', 'O mascote responde dúvidas com base nos documentos aprovados pela empresa.'],
      ['Smartphone', 'Celular, tablet ou computador', 'Entrada com e-mail ou usuário, sem instalar aplicativo.'],
    ],
  },
  {
    title: 'Para o gestor e o RH',
    items: [
      ['ListChecks', 'Provas e quizzes', 'Construtor de perguntas, nota mínima, tentativas e perguntas geradas por IA.'],
      ['Award', 'Certificados automáticos', 'Carga horária, aproveitamento, verso com o conteúdo e validação online.'],
      ['ShieldCheck', 'Conformidade com as NRs', 'Matriz por cargo, validade dos certificados, avisos de vencimento e reciclagem.'],
      ['ChartNoAxesCombined', 'Relatórios e Excel', 'Painel com gráficos e relatórios montados com arrastar e soltar.'],
      ['Users', 'Pessoas, setores e unidades', 'Importação por planilha e cursos liberados por setor, unidade ou filial.'],
    ],
  },
  {
    title: 'Para a empresa',
    items: [
      ['Palette', 'Com a sua marca', 'Logo, cores, tema, mascote, certificado e página inicial da empresa.'],
      ['BellRing', 'Comunicados e avisos', 'Sininho, e-mail e WhatsApp, agenda com calendário e biblioteca de materiais.'],
      ['FolderUp', 'O conteúdo que já existe', 'Vídeos do YouTube, Vimeo e Google Drive, PDFs e pacotes SCORM 1.2 e 2004.'],
      ['Timer', 'Acessos e tempo de estudo', 'Registro de acessos, sessões e horas de estudo por pessoa.'],
      ['LockKeyhole', 'Ambiente exclusivo', 'Cada empresa no seu espaço, com acesso por perfil: aluno, gestor e administrador.'],
    ],
  },
] as const;

export const incertiFacts = [
  ['25+', 'cursos publicados'],
  ['5', 'áreas de conhecimento'],
  ['2', 'unidades: Incerti e Atacadão'],
  ['9', 'cursos na trilha O Especialista em Lubrificantes'],
] as const;

export const incertiScreens = [
  { image: '/media/plataforma/home-catalogo.webp', alt: 'Página inicial da plataforma da Incerti Automotivos com banners e cursos', caption: 'Página inicial com a identidade da Incerti' },
  { image: '/media/plataforma/curso.webp', alt: 'Página do curso Viscosidade, curso 1 da trilha O Especialista em Lubrificantes', caption: 'Curso com módulos, progresso e Minha lista' },
  { image: '/media/plataforma/trilha.webp', alt: 'Mapa da trilha O Especialista em Lubrificantes com etapas, medalha e missões', caption: 'Trilha em mapa, com medalha e missões' },
  { image: '/media/plataforma/admin-personalizado.webp', alt: 'Relatório personalizado de pessoas por cursos no painel administrativo', caption: 'Relatório personalizado com arrastar e soltar' },
] as const;

export const phoneScreens = [
  { image: '/media/plataforma/celular-home.webp', alt: 'Página inicial da plataforma no celular, com cursos em andamento' },
  { image: '/media/plataforma/celular-trilha.webp', alt: 'Trilha gamificada no celular' },
  { image: '/media/plataforma/celular-curso.webp', alt: 'Página do curso Viscosidade no celular' },
] as const;

export const plataformaFaq = [
  ['A plataforma fica com a marca da minha empresa?', 'Sim. Logo, cores, tema claro ou escuro, fonte, mascote do tutor, página inicial e certificado seguem a identidade da empresa. Os colaboradores entram pelo endereço da empresa e veem só os conteúdos dela.'],
  ['Preciso do simulador imersivo para usar a plataforma?', 'Não. A plataforma funciona sozinha, com cursos, provas, trilhas, gamificação e certificados. O simulador técnico imersivo é desenvolvido sob medida e entra na trilha quando a empresa quer acrescentar a prática ao treinamento.'],
  ['Quais equipamentos o simulador usa?', 'Óculos de realidade virtual (Meta Quest), webcam ou o próprio computador com mouse e teclado. O mesmo treinamento roda nos três modos, conforme o equipamento disponível em cada unidade.'],
  ['Posso aproveitar os vídeos e materiais que já tenho?', 'Sim. Vídeos do YouTube, Vimeo ou Google Drive, PDFs, apresentações e pacotes SCORM 1.2 e 2004. A Delumo também produz videoaulas com avatares e narração a partir desses materiais.'],
  ['Como acompanho o desenvolvimento da equipe?', 'O painel mostra participação, progresso, notas, certificados e tempo de estudo por pessoa, setor, unidade e curso. Os relatórios podem ser montados com arrastar e soltar e exportados para o Excel.'],
  ['Funciona no celular?', 'Sim. A plataforma foi feita para celular, tablet e computador, sem instalar aplicativo. O colaborador entra com o e-mail ou o usuário enviado pela empresa.'],
] as const;
