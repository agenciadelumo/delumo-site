import site from "./site";
import service_data from "./ServiceData";
import type { VariantKey } from "@/lib/campaign";

// Landing page de campanhas "Troca de Contador em Erechim" (/troca-de-contador-erechim).
// Tráfego pago do Google Ads (pesquisa) e do Instagram/Facebook, principalmente de Erechim e do Alto Uruguai.
//
// Regras do conteúdo (cliente + Código de Ética do contador, NBC PG 01 + políticas do Google e da Meta):
// - sem preços, descontos, prazos inventados, números de clientes, avaliações ou garantias de resultado;
// - nada que desmereça o contador atual: os "sinais" descrevem situações, não pessoas;
// - fatos da nova jornada somente dos textos oficiais (EC 141/2026, Decreto 13.173/2026 e aviso do eSocial),
//   conferidos em 16/12/2026. Revise junto com src/data/EscalaData.ts.

export const lp_path = "/troca-de-contador-erechim";
export const lp_updated = { iso: "2026-12-17", label: "17/12/2026" };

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
   title: "Quer trocar de contador em Erechim? A Zambon conduz a transição para você",
   text: "Falamos com o escritório atual, recebemos documentos e acessos, conferimos o balanço de entrada e combinamos o mês em que assumimos. A rotina da empresa segue em dia durante a troca.",
   text_social: "A gente cuida da conversa com o escritório atual, dos documentos e dos acessos. Você continua tocando a empresa.",
   whatsapp_intent: "quero trocar de contador",
};

export const hero_variants: Record<VariantKey, HeroVariant> = {
   default: default_variant,
   trocar: {
      ...default_variant,
      eyebrow: "Como trocar de contador",
      title: "Trocar de contador em Erechim, sem parar a sua empresa",
   },
   local: {
      ...default_variant,
      eyebrow: "Rua Itália, 169 – Erechim",
      title: "Contador em Erechim para a sua empresa: trocar de contador é com a Zambon",
      text: `Atendimento presencial no escritório em Erechim e on-line para empresas de ${site.citiesServed} cidades. Conduzimos a troca com o escritório atual e conferimos o balanço de entrada antes de assumir.`,
   },
   insatisfeito: {
      ...default_variant,
      eyebrow: "Atendimento próximo",
      title: "Pensando em trocar de contador em Erechim? Comece por uma conversa",
      text: "Entendemos o momento da sua empresa, apresentamos uma proposta clara e, se fizer sentido, conduzimos a troca com o escritório atual e conferimos o que foi entregue até aqui.",
   },
   mei: {
      ...default_variant,
      eyebrow: "MEI, ME e EPP",
      title: "Trocar de contador em Erechim ou deixar o MEI com acompanhamento",
      text: "Seja para trocar de contador ou para sair do MEI, analisamos o regime, organizamos documentos e acessos e assumimos a rotina no mês combinado.",
      whatsapp_intent: "quero trocar de contador (sou MEI ou estou deixando de ser)",
   },
   regime: {
      ...default_variant,
      eyebrow: "Simples, Presumido e Real",
      title: "Trocar de contador em Erechim e rever o regime tributário da empresa",
      text: "Na troca, conferimos o balanço de entrada, os impostos pagos e as obrigações entregues, e analisamos com você se o regime tributário atual ainda faz sentido.",
      whatsapp_intent: "quero trocar de contador e rever o regime tributário",
   },
   escala: {
      ...default_variant,
      eyebrow: "Nova jornada de trabalho",
      title: "Nova jornada de trabalho: troque de contador em Erechim e ajuste sua folha",
      text: "Desde 16/12/2026 valem duas folgas semanais e até 42 horas por semana. Nosso departamento pessoal revisa escalas, folha e eSocial enquanto conduz a troca de contador.",
      text_social: "Duas folgas por semana e até 42 horas desde 16/12/2026. A gente revisa escalas, folha e eSocial com você.",
      whatsapp_intent: "quero trocar de contador e ajustar a folha à nova jornada de trabalho",
   },
   folha: {
      ...default_variant,
      eyebrow: "Folha e departamento pessoal",
      title: "Trocar de contador em Erechim com a folha e o eSocial em dia",
      text: "Assumimos folha, eSocial e FGTS Digital no mês combinado, revisamos as jornadas para as novas regras e conferimos o que foi entregue pelo escritório anterior.",
      whatsapp_intent: "quero trocar de contador, com atenção à folha de pagamento",
   },
};

export const hero_bullets: string[] = [
   "Conversa com o escritório atual por nossa conta",
   "Conferência do balanço de entrada antes de assumir",
   "Proposta clara antes de qualquer contratação",
];

// ---------- Faixa de confiança (somente fatos de site.ts e ServiceData) ----------

export const trust_items = [
   { value: `Desde ${site.foundedYear}`, label: "escritório em Erechim" },
   { value: "Rua Itália, 169", label: "sala 04, Erechim-RS" },
   { value: `${site.citiesServed} cidades`, label: "com empresas atendidas" },
   { value: `${service_data.length} soluções`, label: "contábeis, fiscais e de folha" },
   { value: "Presencial e on-line", label: "WhatsApp, telefone e videochamada" },
];

// ---------- Sinais de que é hora de trocar ----------

export const signs = {
   title: "Sinais de que é hora de trocar de contador",
   text: "Nenhum deles, sozinho, é motivo para trocar. Mas, quando se repetem, vale conversar com outro escritório.",
   items: [
      { icon: "flaticon-technical-support", title: "Dúvidas sem resposta clara", desc: "Você pergunta sobre impostos, folha ou notas e a resposta demora ou não ajuda a decidir." },
      { icon: "flaticon-document", title: "Guias e prazos em cima da hora", desc: "Guias chegam no dia do vencimento, aparecem multas ou pendências que ninguém explicou." },
      { icon: "flaticon-profit-margin", title: "Imposto que você não entende", desc: "Você não sabe por que paga o que paga, nem se o regime tributário ainda é o mais adequado." },
      { icon: "flaticon-creativity", title: "A empresa cresceu", desc: "Deixou de ser MEI, abriu filial ou contratou funcionários, e o atendimento não acompanhou." },
      { icon: "flaticon-settings", title: "Folha sem plano para a nova jornada", desc: "As duas folgas semanais e o prazo do eSocial chegaram e ninguém revisou as escalas com você." },
      { icon: "flaticon-verified", title: "Falta de proximidade", desc: "Você prefere ter um escritório em Erechim para conversar pessoalmente quando precisar." },
   ],
};

// ---------- Como funciona (regras conferidas: NBC PG 01, Res. CFC sobre contrato e distrato, e-CAC, SPE) ----------

export const steps = {
   title: "Como funciona a troca, sem parar sua empresa",
   text: "Cinco etapas, com datas combinadas entre você, a Zambon e o escritório anterior.",
   items: [
      {
         title: "Diagnóstico e proposta",
         desc: "Conversamos no escritório ou on-line sobre regime tributário, funcionários e pendências conhecidas. Você recebe escopo e valores por escrito antes de decidir.",
      },
      {
         title: "Comunicação ao contador atual",
         desc: "Você comunica a decisão respeitando o aviso e as condições do contrato atual; o encerramento é formalizado por escrito (distrato). Pelo Código de Ética do contador (NBC PG 01, item 4, alínea l), o contador substituído informa ao novo os fatos que ele precisa conhecer; o contato técnico fica com a Zambon.",
      },
      {
         title: "Documentos e acessos",
         desc: "Recebemos livros, balancetes, declarações e dados da folha por termo de entrega. Você autoriza a Zambon no e-CAC (Autorizações de Acesso), no FGTS Digital e na Receita Estadual e, se for o caso, revoga as autorizações antigas.",
      },
      {
         title: "Conferência do balanço de entrada",
         desc: "Antes de assumir, conferimos saldos contábeis, guias pagas, obrigações entregues e pendências. Você fica sabendo em que situação a empresa está.",
      },
      {
         title: "Rotina assumida e planejamento",
         desc: "No mês combinado, guias, folha e obrigações passam a sair pela Zambon. Revisamos o regime tributário e fazemos o planejamento de acordo com a realidade da empresa.",
      },
   ],
};

// ---------- Com o que você não precisa se preocupar ----------

export const no_worries = {
   title: "Com o que você não precisa se preocupar",
   items: [
      "Discutir questões técnicas com o escritório anterior: esse contato é nosso.",
      "Saber o que pedir: enviamos a lista de documentos e acessos necessários.",
      "Ficar sem guias ou folha no mês da troca: a data de corte é combinada antes.",
      "Descobrir pendências depois: a conferência do balanço de entrada vem antes.",
      "Entender sozinho a nova jornada: nosso departamento pessoal revisa as escalas com você.",
      "Ir até o escritório: atendemos também por WhatsApp, telefone, e-mail e videochamada.",
   ],
};

// ---------- Documentos e acessos ----------

export const documents = {
   title: "Documentos e acessos que vamos pedir",
   text: "A lista exata depende do porte e do regime da empresa. Em geral:",
   from_you: {
      title: "Com você",
      items: [
         "Contrato social e alterações (ou o certificado do MEI)",
         "Contrato atual de serviços contábeis, para conferir o prazo de aviso",
         "Certificado digital da empresa, ou Autorização de Acesso no e-CAC para a Zambon (conta gov.br prata ou ouro)",
         "Autorização no sistema do FGTS Digital e do DET, quando houver funcionários",
         "Autorização na Receita Estadual do RS, quando houver inscrição estadual",
         "Acesso ao emissor de notas fiscais de serviço (NFS-e) e ao sistema de vendas, se houver",
      ],
   },
   from_previous: {
      title: "Com o escritório anterior (pedimos com a sua autorização)",
      items: [
         "Livros contábeis e fiscais, balancetes e último balanço",
         "Declarações entregues e respectivos recibos",
         "Guias pagas e parcelamentos em andamento",
         "Dados da folha: empregados, férias, banco de horas e eventos do eSocial",
      ],
   },
};

// ---------- Nova jornada (somente fatos oficiais) ----------

export const escala_block = {
   eyebrow: "Nova jornada de trabalho",
   title: "Fim da escala 6x1: sua folha está preparada?",
   text: "A Emenda Constitucional nº 141/2026 mudou a jornada dos empregados de todos os empregadores, inclusive MEI, ME e EPP. Quem troca de contador agora precisa de alguém que revise escalas, folha e eSocial desde o primeiro mês.",
   facts: [
      { date: "16/12/2026", text: "Duas folgas semanais remuneradas e jornada máxima de 42 horas por semana, sem redução de salário." },
      { date: "15/01/2027", text: "Prazo para atualizar no eSocial a jornada de todos os vínculos ativos (evento S-2206)." },
      { date: "16/12/2027", text: "O limite semanal passa a 40 horas." },
   ],
   note: "O salário-hora passa a ser calculado pelo divisor 210 na fase de 42 horas e 200 na de 40 horas (Decreto nº 13.173/2026).",
   sources: [
      { label: "Emenda Constitucional nº 141/2026 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc141.htm" },
      { label: "Decreto nº 13.173/2026 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13173.htm" },
      {
         label: "Aviso do eSocial sobre o prazo de 15/01/2027",
         url: "https://www.gov.br/esocial/pt-br/noticias/fim-da-escala-6x1-empregadores-devem-informar-as-mudancas-nas-jornadas-de-trabalho-no-esocial-ate-15-de-janeiro",
      },
   ],
   cta_whatsapp: "quero simular o impacto da nova jornada na folha da minha empresa",
};

// ---------- Formulário ----------

export const form_regimes = ["MEI", "Simples Nacional", "Lucro Presumido", "Lucro Real", "Não sei"];
export const form_reasons = [
   "Quero um atendimento mais próximo",
   "Dúvidas sobre impostos ou regime",
   "Folha e nova jornada (6x1)",
   "A empresa cresceu / sair do MEI",
   "Pendências ou atrasos",
   "Outro motivo",
];

// ---------- Perguntas frequentes (respostas diretas, primeiro a resposta) ----------

export const lp_faqs = [
   {
      question: "Posso trocar de contador no meio do ano?",
      answer: "Sim. A troca pode ser feita em qualquer época do ano. O que importa é combinar o mês (competência) a partir do qual o novo escritório assume: até ali, o escritório anterior conclui as obrigações do período do contrato dele, salvo se o distrato disser outra coisa. A troca de contador não muda o regime tributário da empresa.",
   },
   {
      question: "Preciso avisar o contador atual?",
      answer: "Sim. A empresa comunica a decisão por escrito, respeitando o prazo de aviso e as condições do contrato atual, e o encerramento é formalizado em um distrato, que define como e quando os documentos serão devolvidos. Depois disso, a conversa técnica com o escritório anterior fica com a Zambon.",
   },
   {
      question: "Quanto tempo leva a troca de contador?",
      answer: "Depende de quatro fatores: o prazo de aviso do contrato atual, a organização dos documentos, a rapidez na liberação dos acessos (e-CAC, FGTS Digital, Receita Estadual) e a entrega do escritório anterior. Por isso não prometemos um prazo fixo: no diagnóstico, montamos com você um cronograma e a data em que a Zambon passa a responder pela rotina.",
   },
   {
      question: "Quais documentos e acessos vou precisar?",
      answer: "Contrato social e alterações, o contrato atual de serviços contábeis, o certificado digital da empresa ou uma Autorização de Acesso no e-CAC para a Zambon, e as autorizações do FGTS Digital e da Receita Estadual quando houver funcionários ou inscrição estadual. Livros, declarações, guias e dados da folha nós pedimos ao escritório anterior, com a sua autorização.",
   },
   {
      question: "O contador anterior pode ficar com os documentos da empresa?",
      answer: "Os livros e documentos são da empresa, que deve guardá-los enquanto puderem ser exigidos. A forma e a data da devolução costumam constar do distrato, e a entrega é registrada em termo ou protocolo. Com a sua autorização, a Zambon solicita os documentos diretamente ao escritório anterior.",
   },
   {
      question: "A empresa fica sem contador durante a transição?",
      answer: "Não. Antes de começar, combinamos a data de corte: o escritório anterior conclui o que é do período dele e a Zambon assume a partir do mês seguinte. Assim, guias, folha e obrigações não ficam sem responsável.",
   },
   {
      question: "E se aparecerem erros ou pendências do período anterior?",
      answer: "A conferência do balanço de entrada serve para encontrá-los antes de assumirmos: débitos, declarações em atraso ou lançamentos inconsistentes. Perante o Fisco, as obrigações são da empresa; por isso mostramos o que foi encontrado e combinamos com você como regularizar.",
   },
   {
      question: "Preciso trocar o certificado digital e as senhas?",
      answer: "Trocar o certificado não é obrigatório. O recomendado é revogar as autorizações dadas ao escritório anterior (e-CAC, FGTS Digital e Receita Estadual), porque tirar um contador de um sistema nem sempre cancela o acesso já concedido, e trocar senhas que eram compartilhadas, como a do emissor de notas.",
   },
   {
      question: "A troca de contador muda algo na nova jornada de trabalho (fim da 6x1)?",
      answer: "As regras não mudam com a troca, mas o momento é bom para revisar. Desde 16/12/2026 valem duas folgas semanais e até 42 horas por semana, e a jornada de todos os vínculos ativos deve ser atualizada no eSocial até 15/01/2027. Na transição, nosso departamento pessoal revisa escalas, folha e eSocial.",
   },
   {
      question: "A Zambon atende empresas fora de Erechim?",
      answer: `Sim. O escritório fica na Rua Itália, 169, sala 04, em Erechim, e atende empresas de ${site.citiesServed} cidades, presencialmente ou a distância, por WhatsApp, telefone, e-mail e videochamada. Documentos e guias ficam disponíveis no Portal do Cliente.`,
   },
   {
      question: "Quanto custa trocar de contador?",
      answer: "Depende do porte, do regime tributário, do número de funcionários e do volume de notas da empresa, além do que for preciso organizar na transição. Por isso não divulgamos tabela: apresentamos escopo e valores por escrito antes de qualquer contratação.",
   },
   {
      question: "Vocês atendem MEI e quem precisa deixar de ser MEI?",
      answer: "Sim. Atendemos MEI, microempresas e empresas de pequeno porte, e acompanhamos a saída do MEI quando o faturamento ou a atividade exigem, com a escolha do novo regime tributário.",
   },
];

// ---------- WhatsApp ----------

// Mensagem de WhatsApp: nunca usa texto da URL; só rótulos fixos (origem) e o complemento da variante.
export const lp_whatsapp_message = (sourcePhrase: string | null, intent: string) =>
   sourcePhrase
      ? `Olá! Vim ${sourcePhrase} (página Troca de Contador em Erechim) e ${intent}.`
      : `Olá! Vim pela página Troca de Contador em Erechim do site da Zambon e ${intent}.`;
