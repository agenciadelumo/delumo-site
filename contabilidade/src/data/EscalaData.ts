// Destaque da página inicial: ESCALA 6X1 X 4X2 (briefing do cliente)
// Conteúdo informativo sobre a jornada de trabalho e como a Zambon
// apoia as empresas na adequação da folha de pagamento e das escalas.
//
// Situação em 15/12/2026 (conferida nos textos oficiais):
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
// - eSocial: atualização da jornada de todos os vínculos ativos (S-2206) até 15/01/2027.
// Rever este texto se houver nova lei complementar, novas portarias do MTE ou novos comunicados do eSocial.
//
// Fontes oficiais consultadas em 15/12/2026:
// - https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc141.htm
// - https://www2.camara.leg.br/legin/fed/emecon/2026/emendaconstitucional-141-16-outubro-2026-800062-publicacaooriginal-181622-pl.html
// - https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13173.htm
// - https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/legislacao/portarias-1/portarias-vigentes-3/Portaria2041de19denovembrode2026compiladaem11.12.26.pdf
// - https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/legislacao/portarias-1/portarias-vigentes-3/portarias-avulsas
// - https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/fim-da-escala-6-x-1
// - https://www.gov.br/esocial/pt-br/noticias/fim-da-escala-6x1-empregadores-devem-informar-as-mudancas-nas-jornadas-de-trabalho-no-esocial-ate-15-de-janeiro
// - https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm (CLT, arts. 58, 59, 59-A e 60)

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
   text: "A Emenda Constitucional nº 141/2026 acabou com a escala 6x1 como regra geral. A partir de 16 de dezembro de 2026, todo empregado tem direito a dois dias de descanso semanal remunerado e a jornada máxima cai de 44 para 42 horas semanais; a partir de 16 de dezembro de 2027, o limite passa a 40 horas. O salário não pode ser reduzido, e o limite de 8 horas diárias continua: jornadas diárias maiores dependem de acordo de compensação nos termos da convenção coletiva ou da lei. Escalas como a 5x2 e a 4x2 ganham espaço, mas cada mudança afeta custos, quadro de pessoal e convenções coletivas. A Zambon ajuda sua empresa a fazer essa transição com segurança.",
   highlight: "Simule o impacto da nova jornada na sua folha", // frase curta de chamada (ex.: para o botão / banner)
   seo_title: "Fim da escala 6x1: escala 6x1 x 4x2 | Zambon Contabilidade",
   seo_description: "EC 141/2026: fim da escala 6x1, duas folgas semanais e jornada de 42h a partir de 16/12/2026 e de 40h a partir de 16/12/2027. Compare as escalas 6x1 e 4x2 e adeque folha e eSocial com a Zambon.",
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
      desc: "Cláusulas coletivas sobre jornada e descanso incompatíveis com a emenda perdem o efeito a partir de 16/12/2026; as demais continuam valendo. Nos primeiros 90 dias a fiscalização orienta antes de multar, mas folgas e horas devidas desde 16/12/2026 podem ser cobradas pelos empregados.",
   },
]; // 4 impactos para a empresa

export const escala_how_we_help: string[] = [
   "Simulação do impacto na folha ao trocar a 6x1 por escalas como 5x2, 4x2 ou 12x36",
   "Adequação das escalas e jornadas à EC nº 141/2026, à regulamentação do MTE e à convenção coletiva da sua categoria",
   "Revisão de contratos de trabalho, acordos de compensação e banco de horas",
   "Atualização das jornadas de todos os empregados no eSocial dentro do prazo",
   "Recálculo do salário-hora (divisores 210 e 200), das horas extras e dos adicionais na folha de pagamento",
   "Orientação contínua do nosso departamento pessoal durante toda a transição",
]; // 4 a 6 entregas da Zambon

export const escala_faqs: EscalaFaq[] = [
   {
      question: "A escala 6x1 acabou mesmo?",
      answer: "Sim, como regra geral. A Emenda Constitucional nº 141/2026, promulgada em 16 de outubro de 2026 e regulamentada pelo Decreto nº 13.173/2026 e pela Portaria MTE nº 2.041/2026, garante a partir de 16 de dezembro de 2026 dois dias de descanso semanal remunerado, cada um de 24 horas seguidas, um deles preferencialmente aos domingos. Excepcionalmente, convenção ou acordo coletivo pode prever regime de compensação com semanas de uma só folga, desde que o mês garanta a média de duas folgas por semana e ninguém trabalhe mais de seis dias seguidos.",
   },
   {
      question: "Quando as novas regras começam a valer?",
      answer: "As duas folgas semanais são obrigatórias a partir de 16 de dezembro de 2026. Na mesma data, a jornada máxima cai para 42 horas semanais, limite que vale até 15 de dezembro de 2027; a partir de 16 de dezembro de 2027, o limite passa a 40 horas, mantidas as duas folgas. O limite de 8 horas diárias continua: para ir além dele como jornada normal, é preciso acordo de compensação previsto em convenção ou acordo coletivo ou nas hipóteses da legislação trabalhista; sem isso, o excedente é hora extra. Em atividades insalubres há exigências adicionais. Por enquanto, as datas valem também para MEI, microempresas e empresas de pequeno porte, já que a lei complementar que poderia prever medidas transitórias ainda não existe.",
   },
   {
      question: "Posso reduzir o salário dos funcionários junto com a jornada?",
      answer: "Não. A emenda proíbe qualquer redução salarial, nominal ou proporcional, inclusive dos pisos salariais, e a regra vale para os contratos em andamento. Quem já trabalha 40 horas semanais ou menos não tem a jornada reduzida, mas também passa a ter as duas folgas. A empresa deve reorganizar horários e escalas preservando a remuneração.",
   },
   {
      question: "A escala 4x2 é permitida pelas novas regras?",
      answer: "Sim, desde que respeite as regras gerais. A 4x2 garante ao menos dois dias de descanso por semana e, com turnos de 8 horas, fica abaixo do limite semanal. Turnos mais longos dependem de acordo de compensação, nos termos da convenção coletiva ou da lei, e a média do mês não pode ultrapassar o limite semanal. Onde há trabalho aos domingos, o rodízio precisa garantir folgas dominicais periódicas. Cada caso deve ser analisado com base na atividade e na convenção da categoria.",
   },
   {
      question: "O que preciso fazer no eSocial?",
      answer: "Todos os empregadores devem atualizar a jornada de todos os vínculos ativos no eSocial, com os novos códigos de jornada, até 15 de janeiro de 2027, inclusive para quem já tinha duas folgas e trabalhava menos de 42 horas. As admissões a partir de 16 de dezembro de 2026 já devem usar os novos códigos. O prazo vale só para o envio das informações: as novas regras de jornada precisam ser cumpridas desde 16 de dezembro. Nosso departamento pessoal faz essa adequação junto com a revisão das escalas e da folha.",
   },
]; // 4 a 5 perguntas
