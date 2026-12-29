import site from "./site";
import type { VariantKey } from "@/lib/campaign";

// Landing page de campanhas "Troca de Contador em Erechim" (/troca-de-contador-erechim).
// Tráfego pago do Google Ads (pesquisa) e do Instagram/Facebook, principalmente de Erechim e do Alto Uruguai.
//
// Regras do conteúdo (cliente + Código de Ética do contador, NBC PG 01 + políticas do Google e da Meta):
// - sem preços, descontos, prazos inventados, números de clientes, avaliações ou garantias de resultado;
// - nada que desmereça o contador atual;
// - página curta e objetiva: uma ideia por bloco, sem repetir a mesma informação em blocos diferentes;
// - fatos da nova jornada somente dos textos oficiais (EC 141/2026, Decreto 13.173/2026 e aviso do eSocial),
//   conferidos em 16/12/2026. Revise junto com src/data/EscalaData.ts.

export const lp_path = "/troca-de-contador-erechim";
export const lp_updated = { iso: "2026-12-29", label: "29/12/2026" }; // última edição dos textos (dados estruturados e sitemap)

export const lp_seo = {
   title: "Troca de Contador em Erechim e Região | Zambon Contabilidade",
   description:
      "Quer trocar de contador em Erechim ou região? A Zambon conduz a transição com o escritório atual, confere o balanço de entrada e mantém a rotina em dia.",
};

export const lp_service_title = "Troca de Contador"; // valor aceito no campo "servico" (contactOptions e API)

// ---------- Hero: variantes escolhidas pelo termo do anúncio (lista fechada, nunca o texto da URL) ----------

export interface HeroVariant {
   eyebrow: string; // até ~30 caracteres (uma linha no celular)
   title: string; // H1
   text: string; // subtítulo (Google / visita direta)
   text_social: string; // subtítulo curto e mais próximo (Instagram/Facebook)
   whatsapp_intent: string; // complemento da mensagem de WhatsApp
}

const default_variant: HeroVariant = {
   eyebrow: "Troca de contador em Erechim-RS",
   title: "Troque de contador em Erechim sem parar a sua empresa",
   text: "Tratamos com o escritório atual, recebemos os documentos e assumimos no mês combinado. A rotina segue em dia.",
   text_social: "A gente cuida dos documentos, dos acessos e da conversa técnica com o escritório atual. Você continua tocando a empresa.",
   whatsapp_intent: "quero trocar de contador",
};

export const hero_variants: Record<VariantKey, HeroVariant> = {
   default: default_variant,
   trocar: {
      ...default_variant,
      title: "Trocar de contador em Erechim, sem parar a sua empresa",
   },
   local: {
      ...default_variant,
      eyebrow: "Rua Itália, 169 – Erechim",
      title: "Contador em Erechim para cuidar de perto da sua empresa",
      text: `Atendemos no escritório e on-line empresas de ${site.citiesServed} cidades. Se você já tem contador, conduzimos a troca.`,
   },
   insatisfeito: {
      ...default_variant,
      title: "Pensando em trocar de contador? Comece por uma conversa",
      text: "Conte o que a sua empresa precisa e receba uma proposta por escrito. Se fizer sentido, conduzimos a troca.",
   },
   mei: {
      ...default_variant,
      eyebrow: "MEI, ME e EPP em Erechim",
      title: "Troque de contador ou deixe o MEI com acompanhamento",
      text: "Analisamos o regime, organizamos documentos e acessos e assumimos a rotina no mês combinado.",
      whatsapp_intent: "quero trocar de contador (sou MEI ou estou deixando de ser)",
   },
   regime: {
      ...default_variant,
      eyebrow: "Simples, Presumido e Real",
      title: "Troque de contador em Erechim e reveja o regime tributário",
      text: "Conferimos impostos pagos e obrigações entregues e analisamos com você se o regime atual ainda faz sentido.",
      whatsapp_intent: "quero trocar de contador e rever o regime tributário",
   },
   escala: {
      ...default_variant,
      eyebrow: "Nova jornada de trabalho",
      title: "Nova jornada: troque de contador e ajuste a sua folha",
      text: "Desde 16/12/2026 valem duas folgas semanais e até 42 horas. Revisamos escalas, folha e eSocial enquanto conduzimos a troca.",
      text_social: "Duas folgas por semana e até 42 horas desde 16/12/2026. A gente revisa escalas, folha e eSocial com você.",
      whatsapp_intent: "quero trocar de contador e ajustar a folha à nova jornada de trabalho",
   },
   folha: {
      ...default_variant,
      eyebrow: "Folha e departamento pessoal",
      title: "Troque de contador em Erechim com a folha em dia",
      text: "Assumimos folha, eSocial e FGTS Digital no mês combinado e revisamos as jornadas para as novas regras.",
      whatsapp_intent: "quero trocar de contador, com atenção à folha de pagamento",
   },
};

export const hero_bullets: string[] = [
   "Contato técnico com o escritório atual por nossa conta",
   "Impostos e obrigações conferidos antes de assumir",
   "Proposta por escrito antes de contratar",
];

// ---------- Faixa de confiança (somente fatos de site.ts) ----------

export const trust_items = [
   { value: `Desde ${site.foundedYear}`, label: "escritório em Erechim" },
   { value: `${site.citiesServed} cidades`, label: "com empresas atendidas" },
   { value: "Presencial e on-line", label: "você escolhe como falar" },
   { value: "MEI, ME e EPP", label: "comércio, serviços e profissionais" },
];

// ---------- O que muda para a empresa (3 cartões; as fotos ficam em Benefits.tsx) ----------

export const benefits = {
   title: "O que muda para a sua empresa",
   items: [
      { title: "Nós conduzimos a troca", desc: "Pedimos os documentos, organizamos os acessos e tratamos com o escritório anterior." },
      { title: "Você sabe como a empresa está", desc: "Conferimos saldos, guias e obrigações antes de assumir e mostramos o que encontramos." },
      { title: "Você fala com quem cuida", desc: "Atendimento direto no escritório em Erechim, por telefone ou por WhatsApp." },
   ],
};

// ---------- Como funciona ----------
// Regras conferidas: NBC PG 01, Res. CFC sobre contrato e distrato, e-CAC, SPE. O passo a passo completo
// (5 etapas) está na página do serviço, /servicos/troca-de-contador.

export const steps = {
   title: "Como funciona, em 3 passos",
   items: [
      { title: "Conversa e proposta", desc: "Você conta o momento da empresa e recebe escopo e valores por escrito." },
      { title: "Transição", desc: "Você avisa o escritório atual. Nós recebemos os documentos e conferimos tudo." },
      { title: "A Zambon assume", desc: "No mês combinado, guias, folha e obrigações passam a sair por aqui." },
   ],
};

// ---------- Quem faz o quê (documentos e acessos) ----------

export const roles = {
   title: "Quem faz o quê na troca",
   you: {
      title: "Você",
      items: [
         "Comunica a decisão ao escritório atual, no prazo de aviso do contrato",
         "Envia o contrato social e o contrato contábil atual",
         "Autoriza a Zambon no e-CAC e, se for o caso, no FGTS Digital e na Receita Estadual",
      ],
   },
   zambon: {
      title: "A Zambon",
      items: [
         "Envia a lista de documentos e acessos necessários",
         "Pede livros, declarações, guias e dados da folha ao escritório anterior",
         "Confere saldos, impostos pagos e obrigações entregues",
         "Combina a data de corte, para nenhum mês ficar sem responsável",
      ],
   },
};

// ---------- Nova jornada (somente fatos oficiais; fontes e detalhes em /escala-6x1-x-4x2) ----------

export const escala_block = {
   eyebrow: "Nova jornada de trabalho",
   title: "Fim da escala 6x1: sua folha está preparada?",
   text: "A regra vale para todos os empregadores, inclusive MEI. Na troca, revisamos escalas, folha e eSocial.",
   facts: [
      { date: "16/12/2026", text: "Duas folgas semanais e até 42 horas" },
      { date: "15/01/2027", text: "Prazo para atualizar a jornada no eSocial" },
      { date: "16/12/2027", text: "Limite passa a 40 horas semanais" },
   ],
   cta_whatsapp: "quero simular o impacto da nova jornada na folha da minha empresa",
};

// ---------- Formulário ----------

export const form_regimes = ["MEI", "Simples Nacional", "Lucro Presumido", "Lucro Real", "Não sei"];

// ---------- Perguntas frequentes (respostas diretas, primeiro a resposta) ----------

export const lp_faqs = [
   {
      question: "Quanto custa trocar de contador?",
      answer: "Depende do porte, do regime tributário, do número de funcionários e do volume de notas. Você recebe escopo e valores por escrito antes de contratar.",
   },
   {
      question: "Quanto tempo leva a troca?",
      answer: "Depende do aviso previsto no contrato atual, da organização dos documentos e da liberação dos acessos. Na primeira etapa, montamos com você um cronograma com a data em que a Zambon assume.",
   },
   {
      question: "Posso trocar de contador no meio do ano?",
      answer: "Sim, em qualquer época. Combinamos o mês a partir do qual a Zambon assume; até lá, em regra, o escritório anterior conclui as obrigações do período dele. A troca não muda o regime tributário da empresa.",
   },
   {
      question: "Preciso avisar o contador atual?",
      answer: "Sim, por escrito e respeitando o prazo de aviso do contrato. O encerramento é formalizado em um distrato. Depois disso, a conversa técnica com o escritório anterior fica com a Zambon.",
   },
   {
      question: "A empresa fica sem contador durante a transição?",
      answer: "Não. A data de corte é combinada antes: o escritório anterior conclui o período dele e a Zambon assume a partir do mês seguinte.",
   },
   {
      question: "E se aparecerem pendências do período anterior?",
      answer: "A conferência de entrada serve para encontrá-las antes de assumirmos. Perante o Fisco, as obrigações são da empresa; por isso mostramos o que foi encontrado e combinamos com você como regularizar.",
   },
   {
      question: "Vocês atendem MEI e empresas de outras cidades?",
      answer: `Sim. Atendemos MEI, microempresas e empresas de pequeno porte de ${site.citiesServed} cidades, no escritório em Erechim ou por WhatsApp, telefone, e-mail e videochamada.`,
   },
];

// ---------- WhatsApp ----------

// Mensagem de WhatsApp: nunca usa texto da URL; só rótulos fixos (origem) e o complemento da variante.
export const lp_whatsapp_message = (sourcePhrase: string | null, intent: string) =>
   sourcePhrase
      ? `Olá! Vim ${sourcePhrase} (página Troca de Contador em Erechim) e ${intent}.`
      : `Olá! Vim pela página Troca de Contador em Erechim do site da Zambon e ${intent}.`;
