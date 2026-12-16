import site from "./site";

// Conteúdos exclusivos da página inicial: "Como funciona" (4 etapas) e perguntas frequentes gerais.
// Texto original, sem preços, números de clientes ou promessas que dependam de confirmação do cliente.

export interface HomeStep {
   id: number;
   icon: string; // classe flaticon do template
   step: string;
   title: string;
   desc: string;
}

export interface HomeFaq {
   question: string;
   answer: string;
}

// Segmentos em destaque: usados na faixa do Brand.tsx (home e Quem Somos).
// Mantenha a FAQ "Quais segmentos vocês atendem?" coerente com esta lista.
export const home_segments: string[] = [
   "Prestação de Serviços",
   "Comércio Varejista",
   "Bares e Restaurantes",
   "Padarias",
   "E-commerce",
   "Profissionais Liberais",
   "MEI e Microempresas",
];

export const home_process = {
   sub_title: "Como funciona",
   title: "Do primeiro contato à rotina em dia, em quatro etapas",
   steps: [
      {
         id: 1,
         icon: "flaticon-technical-support",
         step: "Etapa 01",
         title: "Fale com a gente",
         desc: "Pelo WhatsApp, por telefone, por e-mail ou com uma visita ao escritório em Erechim. Conte o momento da sua empresa.",
      },
      {
         id: 2,
         icon: "flaticon-document",
         step: "Etapa 02",
         title: "Diagnóstico e proposta",
         desc: "Entendemos a sua situação, simulamos os cenários necessários e apresentamos o escopo e os valores antes de qualquer contratação.",
      },
      {
         id: 3,
         icon: "flaticon-settings",
         step: "Etapa 03",
         title: "Início sem interrupções",
         desc: "Abrimos a empresa, conduzimos a troca de contador ou a migração do MEI e organizamos tudo o que for preciso para começar.",
      },
      {
         id: 4,
         icon: "flaticon-verified",
         step: "Etapa 04",
         title: "Rotina acompanhada",
         desc: "Documentos e guias pelo Portal do Cliente, prazos acompanhados pela equipe e atendimento direto sempre que você precisar.",
      },
   ] as HomeStep[],
};

// O Código Civil (art. 1.182) exige que a escrituração fique a cargo de contabilista habilitado — já citado em ServiceData.
export const home_faqs: HomeFaq[] = [
   {
      question: "A Zambon atende empresas de outras cidades?",
      answer: `Sim. O escritório fica em Erechim (RS), onde atendemos presencialmente, e hoje acompanhamos empresas de ${site.citiesServed} cidades, com atendimento on-line e o mesmo cuidado para quem está longe.`,
   },
   {
      question: "Quais segmentos vocês atendem?",
      answer: "Prestadores de serviço, comércio varejista, bares e restaurantes, padarias, e-commerce, profissionais liberais, MEIs e microempresas, entre outros. Na primeira conversa, verificamos as particularidades da sua atividade.",
   },
   {
      question: "Preciso de contador se a minha empresa não é MEI?",
      answer: "Sim. Fora do MEI, a empresa deve manter escrituração contábil regular sob responsabilidade de um contador habilitado, além de apurar impostos e entregar declarações periódicas.",
   },
   {
      question: "Quem vai cuidar da minha empresa?",
      answer: "A equipe da Zambon Contabilidade, liderada pelo sócio-proprietário Edison Zambon. Você fala diretamente com quem acompanha a sua contabilidade, no escritório, por telefone, WhatsApp ou e-mail.",
   },
   {
      question: "Como envio documentos e recebo as guias?",
      answer: "Pelo Portal do Cliente, que reúne documentos, guias e relatórios em um só lugar, e também pelos nossos canais de atendimento.",
   },
   {
      question: "Quanto custa?",
      answer: "Depende do porte da empresa, do regime tributário, do volume de movimentações e do número de funcionários. Depois de entender o seu caso, enviamos uma proposta clara, com o que está incluído e os valores.",
   },
];
