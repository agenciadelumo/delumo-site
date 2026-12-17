// Destaque da página inicial: ESCALA 6X1 X 4X2 (briefing do cliente)
// Conteúdo informativo sobre a jornada de trabalho e como a Zambon
// apoia as empresas na adequação da folha de pagamento e das escalas.
//
// Situação em 17/12/2026 (conferida nos textos oficiais, salvo o item do STF):
// - Emenda Constitucional nº 141, de 16/10/2026 (DOU de 16/10/2026, edição extra): art. 7º, XIII (8h diárias
//   e 40h semanais), XV (repouso semanal remunerado de 2 dias, um preferencialmente aos domingos) e § 2º
//   (regime compensatório por convenção/acordo coletivo); art. 2º (sem redução salarial, inclusive pisos);
//   art. 3º (cláusulas coletivas incompatíveis perdem efeito após 2 meses); art. 5º (lei complementar poderá
//   prever medidas transitórias para MEI, ME e EPP); art. 6º (42h após 2 meses e 40h um ano depois);
//   art. 7º (convenção/acordo coletivo pode ampliar a jornada diária na transição); art. 10 (vigência).
// - Decreto nº 13.173, de 19/11/2026 (DOU de 19/11/2026, edição extra): turnos de revezamento, 12x36 e
//   divisores 210 (42h) e 200 (40h).
// - Portaria MTE nº 2.041, de 19/11/2026 (DOU de 23/11/2026, edição extra), alterada pelas Portarias MTE
//   nº 2.141/2026 e nº 2.184/2026: folgas de 24h, rodízio de domingos, salário-hora, normas coletivas,
//   banco de horas, atividades insalubres, dupla visita e eSocial.
// - Calendário: 2 folgas e limite de 42h de 16/12/2026 a 15/12/2027; limite de 40h a partir de 16/12/2027.
// - eSocial: atualização da jornada de todos os vínculos ativos (S-2206) até 15/01/2027 (NT S-1.3 08/2026).
// - EC 141, art. 8º: para empregado com diploma de nível superior e remuneração mensal >= 2,5 vezes o teto
//   dos benefícios do RGPS, não se aplicam as regras de duração do trabalho e controle de jornada (salvo
//   liberalidade do empregador ou norma coletiva), respeitados o inciso XV (duas folgas) e o § 2º do art. 7º.
// - STF (ações sobre as regras de transição, entre elas as ADIs 8.041 e 8.042): liminar do relator, ministro
//   Flávio Dino, em 12/11/2026, mantendo o calendário (notícia oficial do STF "STF mantém regra de transição...",
//   vista só pela busca: o portal do STF não pôde ser aberto nesta revisão). Referendo no Plenário virtual
//   marcado para 14 e 15/12/2026 (Agência Senado, 14/12/2026): resultado oficial NÃO confirmado.
//   8h24 sem hora extra até 15/12/2027: SOMENTE IMPRENSA; a página do MTE ainda orienta que, sem acordo de
//   compensação, os 24 minutos são hora extra. Não publicar placar. Rever quando o STF publicar o resultado.
// Rever este texto se houver nova lei complementar, novas portarias do MTE ou novos comunicados do eSocial.
//
// As fontes oficiais ficam em escala_sources (exibidas na página com data de atualização).

export interface EscalaColumn {
   label: string; // ex.: "Escala 6x1"
   subtitle: string; // ex.: "6 dias de trabalho, 1 de descanso"
   items: string[]; // 4 a 5 características
}

export interface EscalaImpact {
   title: string;
   desc: string;
}

export interface EscalaFaq {
   question: string;
   answer: string;
}

export const escala_intro = {
   sub_title: "Escala 6x1 x 4x2",
   title: "Fim da escala 6x1: sua empresa está pronta?", // título forte para o banner da home e o topo da página
   text: "A Emenda Constitucional nº 141/2026 acabou com a escala 6x1 como regra geral. A partir de 16 de dezembro de 2026, todo empregado tem direito a dois dias de descanso semanal remunerado e a jornada máxima cai de 44 para 42 horas semanais; a partir de 16 de dezembro de 2027, o limite passa a 40 horas. O salário não pode ser reduzido. O limite de 8 horas diárias continua. Fechar as 42 horas em cinco dias de 8h24 ainda pede cautela: segundo o noticiado sobre a liminar do STF que manteve o calendário (ADIs 8.041 e 8.042), os 24 minutos não seriam hora extra até 15/12/2027, mas a página do Ministério do Trabalho orienta que, sem acordo de compensação, eles sejam pagos como hora extra. Escalas como a 5x2 e a 4x2 ganham espaço, mas cada mudança afeta custos, quadro de pessoal e convenções coletivas. A Zambon ajuda sua empresa a fazer essa transição com segurança.",
   // Versão curta para o banner da home (sem a regra diária, que depende de detalhes da decisão do STF).
   banner_text: "A Emenda Constitucional nº 141/2026 acabou com a escala 6x1 como regra geral. Desde 16 de dezembro de 2026, todo empregado tem direito a dois dias de descanso semanal remunerado e a jornada máxima é de 42 horas semanais; a partir de 16 de dezembro de 2027, o limite passa a 40 horas, sem redução de salário. A Zambon ajuda sua empresa a fazer essa transição com segurança.",
   highlight: "Simule o impacto da nova jornada na sua folha", // frase curta de chamada (ex.: para o botão / banner)
   page_title: "Fim da escala 6x1 e a nova jornada de trabalho", // H1 da página
   seo_title: "Fim da escala 6x1 e nova jornada | Zambon Contabilidade",
   seo_description: "Duas folgas semanais e 42h desde 16/12/2026, 40h em 16/12/2027 e eSocial até 15/01/2027 (EC 141/2026). Situação atualizada e fontes oficiais.",
};

export const escala_comparison: EscalaColumn[] = [
   {
      label: "Escala 6x1",
      subtitle: "6 dias de trabalho, 1 de descanso",
      items: [
         "Seis dias seguidos de trabalho para uma única folga semanal",
         "Até 15/12/2026, a regra permitia até 44 horas semanais e 8 horas diárias, com uma folga por semana",
         "Deixa de ser permitida como regra geral a partir de 16/12/2026 (EC nº 141/2026)",
         "Cláusulas de convenções e acordos coletivos com jornada acima do novo limite ou com menos de duas folgas semanais (fora do regime de compensação) perdem o efeito a partir de 16/12/2026",
         "Semana com uma só folga passa a ser exceção: depende de convenção ou acordo coletivo que garanta, no mês, a média de duas folgas por semana",
      ],
   },
   {
      label: "Escala 4x2",
      subtitle: "4 dias de trabalho, 2 de descanso",
      items: [
         "Ciclo de 6 dias, com folgas que se revezam ao longo das semanas",
         "Garante ao menos dois dias de descanso em cada semana, como exige a nova regra",
         "Com turnos de 8 horas, a média fica em cerca de 37 horas semanais, abaixo dos limites de 42 e de 40 horas",
         "Turnos acima de 8 horas dependem de acordo de compensação, nos termos da convenção coletiva ou da lei, sem que a média do mês ultrapasse o limite semanal",
         "O ciclo pode precisar de ajustes para garantir folgas aos domingos com a frequência exigida (no comércio, ao menos uma vez a cada três semanas)",
      ],
   },
]; // exatamente 2 colunas: 6x1 e 4x2

export const escala_impacts: EscalaImpact[] = [
   {
      title: "Custo da folha e valor da hora",
      desc: "A redução da jornada não pode reduzir salários, nem os pisos da categoria. Com o mesmo salário remunerando menos horas, o salário-hora passa a ser calculado pelo divisor 210 (fase de 42 horas) e 200 (fase de 40 horas), o que encarece horas extras, adicional noturno e demais parcelas calculadas por hora.",
   },
   {
      title: "Quadro de pessoal e cobertura",
      desc: "Com duas folgas de 24 horas por semana, rodízio de domingos e escala de revezamento mensal onde há trabalho aos domingos, pode ser necessário redistribuir turnos ou contratar para manter o atendimento, principalmente em operações abertas aos fins de semana.",
   },
   {
      title: "Horas extras e compensação",
      desc: "Horas acima do novo limite devem ser compensadas ou pagas como extras. O saldo de banco de horas acumulado até 15/12/2026 segue o acordo que o criou; daí em diante valem os novos limites. Acordos individuais de compensação, de banco de horas e de 12x36 incompatíveis com a emenda deixam de valer e precisam ser revistos.",
   },
   {
      title: "Convenção coletiva e riscos trabalhistas",
      desc: "Cláusulas coletivas sobre jornada e descanso incompatíveis com a emenda perdem o efeito a partir de 16/12/2026; as demais continuam valendo. Nos primeiros 90 dias de cada nova obrigação, a fiscalização aplica a dupla visita (orienta antes de autuar), salvo falta de registro do empregado, fraude ou embaraço à fiscalização; folgas e horas devidas desde 16/12/2026 podem ser cobradas pelos empregados.",
   },
]; // 4 impactos para a empresa

export const escala_how_we_help: string[] = [
   "Simulação do impacto na folha ao trocar a 6x1 por escalas como 5x2, 4x2 ou 12x36",
   "Adequação das escalas e jornadas à EC nº 141/2026, à decisão do STF, à regulamentação do MTE e à convenção coletiva da sua categoria",
   "Revisão de contratos de trabalho, acordos de compensação e banco de horas",
   "Atualização das jornadas de todos os empregados no eSocial dentro do prazo",
   "Recálculo do salário-hora (divisores 210 e 200), das horas extras e dos adicionais na folha de pagamento",
   "Orientação contínua do nosso departamento pessoal durante toda a transição",
]; // 4 a 6 entregas da Zambon

// Perguntas escritas como as pessoas perguntam a buscadores e assistentes de IA (resposta direta primeiro).
// O mesmo conteúdo alimenta o acordeão da página e o FAQPage (JSON-LD) — manter os dois iguais.
export const escala_faqs: EscalaFaq[] = [
   {
      question: "A escala 6x1 acabou?",
      answer: "Sim, como regra geral. A Emenda Constitucional nº 141/2026, promulgada em 16 de outubro de 2026 e regulamentada pelo Decreto nº 13.173/2026 e pela Portaria MTE nº 2.041/2026, garante desde 16 de dezembro de 2026 dois dias de descanso semanal remunerado, cada um de 24 horas seguidas, um deles preferencialmente aos domingos. Excepcionalmente, convenção ou acordo coletivo pode prever regime de compensação com semanas de uma só folga, desde que o mês garanta a média de duas folgas por semana e ninguém trabalhe mais de seis dias seguidos. No STF, a liminar do relator nas ações sobre a transição (entre elas as ADIs 8.041 e 8.042) manteve esse calendário.",
   },
   {
      question: "Quando começa a nova jornada de trabalho?",
      answer: "Em 16 de dezembro de 2026. Desde essa data valem as duas folgas semanais e a jornada máxima de 42 horas por semana, até 15 de dezembro de 2027; a partir de 16 de dezembro de 2027, o limite passa a 40 horas, mantidas as duas folgas. O limite de 8 horas diárias continua na Constituição. Sobre fechar as 42 horas em cinco dias de 8h24: segundo o noticiado sobre a liminar do STF (ADIs 8.041 e 8.042), os 24 minutos diários não seriam hora extra até 15/12/2027, mas a página do Ministério do Trabalho orienta que, sem acordo de compensação, eles sejam pagos como hora extra. Até a decisão final do STF, o caminho mais seguro para jornadas diárias maiores é o acordo de compensação previsto em convenção ou acordo coletivo ou na lei.",
   },
   {
      question: "A nova jornada vale para MEI, microempresa e empresa de pequeno porte?",
      answer: "Sim, por enquanto com as mesmas datas. A emenda permite que uma lei complementar crie medidas transitórias para MEI, microempresas e empresas de pequeno porte, condicionadas à manutenção do emprego, mas essa lei ainda não existe. Até lá, segundo o Ministério do Trabalho e Emprego, as datas de 16/12/2026 (42 horas e duas folgas) e de 16/12/2027 (40 horas) valem para todos os empregadores.",
   },
   {
      question: "Como fica a escala do comércio e de restaurantes em Erechim?",
      answer: "As regras são nacionais, então valem igualmente em Erechim e no Alto Uruguai: duas folgas de 24 horas por semana e até 42 horas semanais. Onde há trabalho aos domingos, a empresa precisa de escala de revezamento mensal. No comércio em geral, a folga deve coincidir com o domingo ao menos uma vez a cada três semanas; nas demais atividades, como bares e restaurantes que não estejam nessa regra, preferencialmente uma vez a cada quatro semanas. Também é preciso conferir a convenção coletiva da categoria, porque cláusulas incompatíveis com a emenda perderam efeito em 16/12/2026.",
   },
   {
      question: "Precisa mudar o contrato de trabalho ou o acordo coletivo?",
      answer: "A emenda vale para os contratos em andamento, sem redução de salário, então a nova jornada se aplica mesmo sem aditivo. Mas acordos individuais de compensação, de banco de horas e de 12x36 incompatíveis com as novas regras deixam de valer no que couber e precisam ser revistos, assim como as cláusulas coletivas sobre jornada e descanso. Recomendamos registrar por escrito a nova jornada e a nova escala de cada empregado e acompanhar a renegociação da convenção coletiva da categoria.",
   },
   {
      question: "Posso reduzir o salário dos funcionários junto com a jornada?",
      answer: "Não. A emenda proíbe qualquer redução salarial, nominal ou proporcional, inclusive dos pisos salariais, e a regra vale para os contratos em andamento. Quem já trabalha 40 horas semanais ou menos não tem a jornada reduzida, mas também passa a ter as duas folgas. Para quem recebe por hora, dia, tarefa ou peça, o valor da unidade é ajustado para manter a remuneração mensal (Portaria MTE nº 2.041/2026, com a redação da Portaria nº 2.184/2026).",
   },
   {
      question: "Como calcular o impacto da nova jornada na folha de pagamento?",
      answer: "Comece pelo salário-hora: com o mesmo salário mensal remunerando menos horas, ele passa a ser calculado pelo divisor 210 na fase de 42 horas e 200 na de 40 horas (Decreto nº 13.173/2026). Isso encarece horas extras, adicional noturno e demais parcelas calculadas por hora. Depois, compare a escala atual com a nova (5x2, 4x2 ou 12x36), veja quantos turnos ficam descobertos com as duas folgas e o rodízio de domingos, e calcule o custo de cobrir essas horas com extras ou com novas contratações. O departamento pessoal da Zambon faz essa simulação com os dados da sua folha.",
   },
   {
      question: "O que preciso fazer no eSocial?",
      answer: "Todos os empregadores devem atualizar a jornada de todos os vínculos ativos no eSocial, pelo evento S-2206, com os novos códigos de jornada (NT S-1.3 08/2026), até 15 de janeiro de 2027, inclusive para quem já tinha duas folgas e trabalhava menos de 42 horas. As admissões a partir de 16 de dezembro de 2026 já devem usar os novos códigos. O prazo vale só para o envio das informações: as novas regras de jornada precisam ser cumpridas desde 16 de dezembro.",
   },
   {
      question: "A escala 4x2 é permitida pelas novas regras?",
      answer: "Sim, desde que respeite as regras gerais. A 4x2 garante ao menos dois dias de descanso por semana e, com turnos de 8 horas, fica abaixo do limite semanal. Turnos mais longos dependem de acordo de compensação, nos termos da convenção coletiva ou da lei, e a média do mês não pode ultrapassar o limite semanal. Onde há trabalho aos domingos, o rodízio precisa garantir folgas dominicais periódicas. Cada caso deve ser analisado com base na atividade e na convenção da categoria.",
   },
   {
      question: "O que acontece com o banco de horas e com a escala 12x36?",
      answer: "O saldo de banco de horas acumulado até 15/12/2026 é liquidado conforme o acordo que o criou; daí em diante valem os novos limites. A 12x36 continua possível, mas, se a média mensal passar do limite semanal, as horas excedentes são compensadas ou pagas como extras, conforme a norma coletiva (Decreto nº 13.173/2026). Em atividades insalubres, a jornada só pode ser prorrogada nos casos previstos na Portaria MTE nº 2.041/2026.",
   },
   {
      question: "Algum empregado fica fora do limite de 42 horas?",
      answer: "Sim. Pelo art. 8º da Emenda Constitucional nº 141/2026, as regras de duração do trabalho e de controle de jornada não se aplicam ao empregado com diploma de nível superior que receba salário mensal igual ou superior a duas vezes e meia o teto dos benefícios do INSS (Regime Geral de Previdência Social), salvo por liberalidade do empregador ou previsão em acordo ou convenção coletiva. Mesmo nesse caso, continuam valendo as duas folgas semanais remuneradas.",
   },
   {
      question: "O que o STF decidiu sobre o fim da escala 6x1?",
      answer: "Em 12/11/2026, o relator das ações que questionam as regras de transição (entre elas as ADIs 8.041 e 8.042), ministro Flávio Dino, manteve em decisão liminar o início da nova jornada em 16/12/2026 e fixou regras de transição; segundo o noticiado, uma delas é que, até 15/12/2027, os 24 minutos de uma jornada de 8h24 em cinco dias não sejam tratados como hora extra. A liminar foi levada a referendo do Plenário, em sessão virtual marcada para 14 e 15/12/2026, e o resultado oficial ainda não foi publicado. Acompanhamos o caso e atualizamos esta página.",
   },
   {
      question: "A empresa já pode ser multada?",
      answer: "Nos primeiros 90 dias de cada nova obrigação, contados de 16/12/2026 (duas folgas e 42 horas) e de 16/12/2027 (40 horas), a fiscalização do trabalho aplica a dupla visita: orienta antes de autuar. A regra não vale para falta de registro do empregado, fraude ou embaraço à fiscalização. Além disso, folgas e horas devidas desde 16/12/2026 podem ser cobradas pelos empregados.",
   },
];

// Data da última revisão do conteúdo da página (exibida e usada no JSON-LD e no sitemap).
export const escala_updated = { iso: "2026-12-17", label: "17/12/2026" };

// Resposta rápida (primeiro parágrafo da página): direta, com datas, para leitores e assistentes de IA.
export const escala_quick_answer =
   "A escala 6x1 deixou de ser permitida como regra geral em 16 de dezembro de 2026. Pela Emenda Constitucional nº 141/2026, todo empregado tem direito a duas folgas semanais remuneradas e, como regra geral, a jornada máxima é de 42 horas por semana até 15/12/2027, caindo para 40 horas a partir de 16/12/2027, sem redução de salário. Os empregadores devem atualizar a jornada de todos os vínculos ativos no eSocial até 15/01/2027. No STF, o relator das ações sobre a transição manteve esse calendário em liminar de 12/11/2026, levada a referendo do Plenário; o resultado oficial ainda não foi publicado.";

export interface EscalaSource {
   label: string;
   url: string;
}

export interface EscalaStatusItem {
   date?: string; // dd/mm/aaaa
   text: string;
   source?: EscalaSource;
}

// Fontes oficiais lidas em 16/12/2026 (planalto.gov.br e gov.br).
export const escala_sources = {
   ec141: { label: "Emenda Constitucional nº 141/2026 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc141.htm" },
   decreto: { label: "Decreto nº 13.173/2026 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13173.htm" },
   portaria: {
      label: "Portaria MTE nº 2.041/2026, texto compilado em 11/12/2026 (gov.br)",
      url: "https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/legislacao/portarias-1/portarias-vigentes-3/Portaria2041de19denovembrode2026compiladaem11.12.26.pdf",
   },
   mte: { label: "Fim da escala 6x1: página do Ministério do Trabalho e Emprego", url: "https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/fim-da-escala-6-x-1" },
   esocial: {
      label: "Aviso do eSocial sobre o prazo de 15/01/2027",
      url: "https://www.gov.br/esocial/pt-br/noticias/fim-da-escala-6x1-empregadores-devem-informar-as-mudancas-nas-jornadas-de-trabalho-no-esocial-ate-15-de-janeiro",
   },
   senado: {
      label: "Agência Senado: semana de 42 horas e dois dias de folga (14/12/2026)",
      url: "https://www12.senado.leg.br/noticias/materias/2026/12/14/semana-de-42-horas-e-dois-dias-de-folga-comeca-a-valer-nesta-quarta-feira",
   },
   camara: {
      label: "Agência Câmara: aprovação em dois turnos (27/05/2026)",
      url: "https://www.camara.leg.br/noticias/1277141-camara-aprova-em-dois-turnos-fim-da-escala-6x1-com-jornada-maxima-de-40-horas-semanais",
   },
   stf: {
      label: "STF: liminar mantém a regra de transição da jornada 5x2 (novembro de 2026)",
      url: "https://noticias.stf.jus.br/?p=167784",
   },
   stf_entenda: {
      label: "STF: entenda as regras de transição em julgamento",
      url: "https://noticias.stf.jus.br/postsnoticias/entenda-stf-vai-decidir-regras-de-transicao-para-implementacao-da-jornada-5x2/",
   },
} satisfies Record<string, EscalaSource>;

// Quadro "Situação em dezembro de 2026": o que está aprovado e em vigor x o que ainda depende de definição.
export const escala_status: { in_force: EscalaStatusItem[]; pending: EscalaStatusItem[] } = {
   in_force: [
      { date: "16/10/2026", text: "Promulgada a Emenda Constitucional nº 141/2026: duas folgas semanais remuneradas e limite de 40 horas, com transição.", source: escala_sources.ec141 },
      { date: "12/11/2026", text: "No STF, liminar do relator nas ações sobre a transição (entre elas as ADIs 8.041 e 8.042) mantém o calendário e fixa regras de transição; a decisão foi levada a referendo do Plenário.", source: escala_sources.stf },
      { date: "19/11/2026", text: "Decreto nº 13.173/2026 e Portaria MTE nº 2.041/2026 regulamentam folgas, domingos, divisores 210 e 200, banco de horas e 12x36.", source: escala_sources.portaria },
      { date: "16/12/2026", text: "Em vigor: duas folgas de 24 horas por semana e jornada máxima de 42 horas semanais, sem redução de salário.", source: escala_sources.mte },
      { date: "15/01/2027", text: "Prazo para atualizar no eSocial a jornada de todos os vínculos ativos (evento S-2206).", source: escala_sources.esocial },
      { date: "16/12/2027", text: "O limite semanal passa a 40 horas, mantidas as duas folgas.", source: escala_sources.ec141 },
   ],
   pending: [
      { text: "Lei complementar com medidas transitórias para MEI, microempresas e empresas de pequeno porte (prevista na emenda, ainda não editada)." },
      { text: "Lei sobre regimes diferenciados de jornada e descanso para atividades específicas." },
      { text: "Resultado oficial do referendo da liminar no Plenário do STF (sessão virtual marcada para 14 e 15/12/2026) e publicação do acórdão.", source: escala_sources.senado },
      { text: "Renegociação das convenções e acordos coletivos de cada categoria." },
   ],
};

// Lista completa exibida em "Fontes oficiais" (ordem de leitura).
export const escala_source_list: EscalaSource[] = [
   escala_sources.ec141,
   escala_sources.decreto,
   escala_sources.portaria,
   escala_sources.mte,
   escala_sources.esocial,
   escala_sources.senado,
   escala_sources.camara,
   escala_sources.stf,
   escala_sources.stf_entenda,
];
