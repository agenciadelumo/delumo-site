import { StaticImageData } from "next/image";

import img_1 from "@/assets/img/zambon/reforma-comercio-abrindo.jpg";
import img_2 from "@/assets/img/zambon/gestao.jpg";
import img_3 from "@/assets/img/zambon/mei.jpg";
import img_4 from "@/assets/img/zambon/reforma-caixa-mercado.jpg";
import img_5 from "@/assets/img/zambon/reforma-b2b-metalurgica.jpg";

// Destaques da Reforma Tributária (briefing do cliente):
// MUDANÇA – REFORMA TRIBUTÁRIA | PESQUISAR > ORIENTAÇÃO | IMPACTO NO SEU NEGÓCIO
// IMPACTO PARA QUEM VENDE PARA CONSUMIDOR FINAL | IMPACTO PARA QUEM VENDE B2B
//
// Fontes oficiais consultadas em 15/12/2026 (conferir o texto oficial antes de cada atualização):
// - EC 132/2023 (art. 156-A e art. 195, § 17, da CF: cobrança no destino e tributo "por fora";
//   ADCT arts. 125 a 129: ano-teste 2026, CBS/IS/fim do PIS-Cofins/IPI zero em 2027, IBS 0,1% em 2027-2028,
//   redução de ICMS/ISS de 2029 a 2032 e extinção em 2033)
//   https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm
// - LC 214/2025, texto compilado com as alterações da LC 227/2026 (arts. 31 a 35: split payment;
//   art. 41: Simples/MEI; art. 47: créditos; arts. 112 a 118: cashback; art. 125: cesta básica;
//   arts. 127, 128 e 137: reduções de 30% e 60%; arts. 343 a 348: transição e dispensa de recolhimento em 2026;
//   art. 517: alterações na LC 123 — opção semestral pelo regime regular, exercida em setembro e março)
//   https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm
// - LC 227, de 13/01/2026 (institui o Comitê Gestor do IBS — CGIBS)
//   https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp227.htm
//   https://www2.camara.leg.br/legin/fed/leicom/2026/leicomplementar-227-13-janeiro-2026-798657-normaatualizada-pl.pdf
// - Resolução do Senado Federal nº 61, de 10/12/2026 (DOU de 11/12/2026): alíquota de referência da CBS de 10,5% para 2027
//   https://www2.camara.leg.br/legin/fed/ressen/2026/resolucao-61-10-dezembro-2026-800467-publicacaooriginal-182479-pl.html
// - Decreto nº 12.955/2026 (Regulamento da CBS; art. 28, § 5º: meios de pagamento; art. 33: split payment gradual, em etapas)
//   https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d12955.htm
// - Receita Federal: documentação técnica da Plataforma Pública do Split Payment (Ato Conjunto RFB/CGIBS nº 2/2026)
//   https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/junho/receita-federal-e-cgibs-publicaram-hoje-a-documentacao-tecnica-da-plataforma-publica-do-split-payment
// - Receita Federal: Resolução CGSN nº 186 (opção pelo regime regular de IBS/CBS; não se aplica ao SIMEI)
//   https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/abril/cgsn-define-prazos-de-opcao-pelo-simples-nacional-e-pelo-regime-regular-do-ibs-e-da-cbs-para-2027
// - Portal do Simples Nacional: manual da opção pelo regime regular do IBS e da CBS
//   https://www8.receita.fazenda.gov.br/SimplesNacional/Arquivos/manual/Manual%20op%C3%A7%C3%A3o%20regime%20regular%20IBS%20e%20CBS%20no%20Simples%20Nacional.pdf
// - Agência Gov: Simples híbrido (opções em março e setembro; MEI sem opção pelo regime regular)
//   https://agenciagov.ebc.com.br/noticias/202609/empresas-do-simples-nacional-ja-podem-optar-pelo-recolhimento-de-ibs-e-cbs-fora-do-regime-unificado
// - Agência Gov: regras que passam a valer a partir de 2027 (CBS, IBS, IS, IPI, cesta básica, cashback, Simples)
//   https://agenciagov.ebc.com.br/noticias/202611/reforma-tributaria-entenda-as-regras-que-passam-a-valer-a-partir-de-2027-1

export interface ReformaTopic {
   id: number;
   slug: string; // âncora na página /reforma-tributaria (#slug)
   tag: string; // rótulo curto exibido no card (ex.: "Mudança")
   title: string; // título do destaque
   summary: string; // 1 a 2 frases para o card da home
   image: StaticImageData;
   image_alt: string; // descrição da foto (acessibilidade)
   image_position?: string; // object-position opcional da foto, usado no recorte 4:3 da página interna e no card alto do carrossel da home (ex.: "20% center")
   text: string; // texto explicativo na página interna ("\n\n" separa parágrafos, para facilitar a leitura no celular)
   points: string[]; // 3 a 5 tópicos objetivos
}

export interface ReformaStep {
   year: string; // ex.: "2026"
   title: string;
   desc: string;
}

export interface ReformaFaq {
   question: string;
   answer: string;
}

export const reforma_intro = {
   sub_title: "Reforma Tributária",
   title: "A Reforma Tributária já começou. Sua empresa está preparada?",
   text: "A Reforma Tributária do consumo (Emenda Constitucional 132/2023 e Leis Complementares 214/2025 e 227/2026) substitui PIS, Cofins, ICMS e ISS por um IVA dual: a CBS, federal, e o IBS, de estados e municípios. Depois do ano-teste de 2026, a CBS começa a ser cobrada de forma efetiva em janeiro de 2027, quando o PIS e a Cofins são extintos e o IPI tem a alíquota zerada, exceto para produtos com industrialização incentivada na Zona Franca de Manaus.\n\nA transição vai até 2033 e afeta preços, margens, fluxo de caixa, sistemas e contratos. A Zambon Contabilidade acompanha cada etapa e orienta sua empresa com base na legislação vigente.",
   checklist: [
      "Acompanhamento contínuo da legislação e da regulamentação",
      "Simulação do impacto da CBS e do IBS no seu negócio",
      "Orientação sobre crédito, preços e emissão de notas fiscais",
      "Análise da melhor opção para empresas do Simples Nacional",
   ] as string[], // 4 itens curtos
   seo_title: "Reforma Tributária para empresas | Zambon Contabilidade",
   seo_description: "CBS e IBS, fim do PIS/Cofins em 2027 e transição até 2033: veja os impactos da Reforma Tributária para quem vende ao consumidor final e B2B.",
};

export const reforma_topics: ReformaTopic[] = [
   {
      id: 1,
      slug: "mudanca",
      tag: "Mudança",
      title: "O que muda com a Reforma Tributária",
      summary: "CBS e IBS substituem PIS, Cofins, ICMS e ISS. Em 2027, a CBS passa a ser cobrada de forma efetiva e o PIS e a Cofins deixam de existir.",
      image: img_1,
      image_alt: "Comerciante levanta a porta de aço para abrir sua loja pela manhã",
      text: "A Reforma Tributária cria um IVA dual: a Contribuição sobre Bens e Serviços (CBS), de competência federal, e o Imposto sobre Bens e Serviços (IBS), compartilhado por estados e municípios. Juntos, eles substituem PIS, Cofins, ICMS e ISS.\n\nA partir de 2027, o IPI tem alíquota zero (exceto para produtos com industrialização incentivada na Zona Franca de Manaus) e passa a ser cobrado o Imposto Seletivo, que incide sobre bens e serviços prejudiciais à saúde ou ao meio ambiente.\n\nO novo modelo adota a não cumulatividade, com crédito amplo do imposto pago nas etapas anteriores (salvo exceções previstas em lei, como as aquisições de uso ou consumo pessoal), e a cobrança no destino, ou seja, pelas alíquotas do estado e do município de destino da operação.\n\nEm 2026, os novos tributos foram testados com alíquotas reduzidas (0,9% de CBS e 0,1% de IBS); a partir de 2027, a mudança passa a pesar no caixa das empresas.",
      points: [
         "CBS substitui PIS e Cofins a partir de janeiro de 2027",
         "ICMS e ISS diminuem gradualmente entre 2029 e 2032, enquanto o IBS aumenta",
         "Crédito amplo: o imposto pago na compra abate o devido na venda",
         "Cobrança no destino e Imposto Seletivo sobre itens prejudiciais à saúde ou ao meio ambiente",
         "ICMS e ISS extintos e modelo completo em vigor a partir de 2033",
      ],
   },
   {
      id: 2,
      slug: "pesquisar-e-orientar",
      tag: "Orientação",
      title: "Da pesquisa à orientação prática",
      summary: "Nós pesquisamos leis, regulamentos e atos dos órgãos fiscais e transformamos tudo em orientação prática para a sua empresa.",
      image: img_2,
      image_alt: "Duas pessoas apontam gráficos e relatórios financeiros impressos, ao lado de um notebook",
      text: "A regulamentação da reforma está sendo construída em etapas: leis complementares, resoluções do Senado, regulamentos da CBS e do IBS, atos da Receita Federal, do Comitê Gestor do IBS e do Comitê Gestor do Simples Nacional, além de novas regras para os documentos fiscais. Acompanhar esse volume de normas exige dedicação.\n\nNa Zambon, nossa equipe pesquisa cada novidade, avalia como ela se aplica ao seu segmento e traduz o conteúdo técnico em decisões claras. Assim, você sabe o que fazer, quando fazer e por quê, sem depender de informações soltas ou desencontradas.",
      points: [
         "Monitoramento da LC 214/2025, da LC 227/2026 e dos novos regulamentos",
         "Análise do enquadramento da sua atividade e de eventuais reduções de alíquota",
         "Comunicação clara sobre prazos, obrigações e mudanças na nota fiscal",
         "Revisão periódica das estratégias conforme a transição avança",
      ],
   },
   {
      id: 3,
      slug: "impacto-no-seu-negocio",
      tag: "Seu negócio",
      title: "Impacto no seu negócio",
      summary: "Preços, margens, fluxo de caixa, sistemas e contratos serão afetados. Planejar com antecedência evita surpresas.",
      image: img_3,
      image_alt: "Costureira sorridente trabalhando à máquina de costura em seu ateliê",
      text: "A troca de tributos altera a forma de calcular o custo e o preço de venda, porque a CBS e o IBS não integram a própria base de cálculo (são cobrados \"por fora\" do preço) e os créditos ficam mais amplos.\n\nDependendo do setor e do volume de compras que geram crédito, a carga tributária pode aumentar ou diminuir; atividades com poucos insumos, como muitos prestadores de serviços, merecem atenção especial.\n\nO split payment, que separa o imposto no momento do pagamento eletrônico, será implantado de forma gradual e tende a mudar o fluxo de caixa. Também será preciso adequar o sistema emissor de notas, o cadastro de produtos e serviços e as cláusulas de preço dos contratos de longo prazo.",
      points: [
         "Revisão da formação de preços e das margens de lucro",
         "Planejamento do fluxo de caixa diante do split payment",
         "Atualização de sistemas, cadastros e emissão de notas fiscais",
         "Revisão de contratos com reajuste ou preço fixo de longo prazo",
         "Verificação de regimes diferenciados, com reduções de 30% ou 60% nas alíquotas",
      ],
   },
   {
      id: 4,
      slug: "impacto-consumidor-final",
      tag: "B2C",
      title: "Impacto para quem vende ao consumidor final",
      summary: "No varejo e nos serviços ao consumidor, o imposto fica visível na nota e a definição do preço final passa a exigir mais atenção.",
      image: img_4,
      image_alt: "Operadora de caixa entrega o cupom fiscal a um cliente que paga com cartão em um mercado de bairro",
      image_position: "20% center", // operadora à esquerda: continua visível no card estreito da home
      text: "Para quem vende diretamente ao consumidor, como comércio varejista, bares, restaurantes, padarias e e-commerce, a reforma muda a composição do preço final. A CBS e o IBS são destacados nos documentos fiscais, o que dá ao cliente mais transparência sobre o quanto paga de imposto.\n\nOs alimentos da Cesta Básica Nacional têm alíquota zero, e famílias de baixa renda inscritas no CadÚnico, com renda mensal de até meio salário mínimo por pessoa, têm direito à devolução de parte desses tributos (cashback), o que pode influenciar o consumo.\n\nComo o consumidor final não aproveita crédito, permanecer no Simples Nacional tradicional pode continuar fazendo sentido nesse mercado, mas cada caso precisa ser simulado.",
      points: [
         "Revisão do preço final e da comunicação de preços ao cliente",
         "Destaque da CBS e do IBS nos cupons e notas fiscais",
         "Atenção aos produtos com alíquota zero ou reduzida",
         "Acompanhamento da implantação do split payment nos meios de pagamento",
         "Avaliação da permanência no Simples Nacional",
      ],
   },
   {
      id: 5,
      slug: "impacto-b2b",
      tag: "B2B",
      title: "Impacto para quem vende B2B",
      summary: "Quem vende para outras empresas precisa avaliar quanto crédito gera ao cliente, pois isso pode influenciar a decisão de compra.",
      image: img_5,
      image_alt: "Dono de uma pequena metalúrgica mostra peças usinadas a um comprador de outra empresa",
      text: "Nas vendas entre empresas, o crédito passa a ser um diferencial competitivo: o cliente que apura CBS e IBS no regime regular abate do seu imposto o valor pago na compra. Quando ele compra de uma empresa do Simples Nacional, o crédito se limita ao valor de CBS e IBS cobrado dentro do regime unificado, em regra menor.\n\nPor isso, a lei permite que a empresa do Simples recolha IBS e CBS pelo regime regular, fora da guia única, gerando crédito integral ao comprador. A escolha vale por semestre, é feita em setembro (para o semestre que começa em janeiro) ou em março (para o que começa em julho) e precisa ser bem calculada, porque pode aumentar a carga da própria empresa.\n\nTambém é hora de revisar contratos, tabelas de preço e a cadeia de fornecedores, priorizando parceiros que gerem crédito e estejam em dia com as novas obrigações.",
      points: [
         "Simulação do crédito de CBS e IBS gerado aos seus clientes",
         "Análise da opção do Simples Nacional pelo recolhimento por fora",
         "Revisão de contratos, tabelas de preço e condições comerciais",
         "Avaliação da cadeia de fornecedores e do aproveitamento de créditos",
      ],
   },
];

// Cronograma de transição (fonte: EC 132/2023 e LC 214/2025) — 4 a 6 marcos
export const reforma_timeline: ReformaStep[] = [
   {
      year: "2023",
      title: "Emenda Constitucional 132",
      desc: "Promulgada a reforma do consumo, que cria a CBS, o IBS e o Imposto Seletivo.",
   },
   {
      year: "2025",
      title: "Lei Complementar 214",
      desc: "Institui os novos tributos e define regras, regimes diferenciados e transição.",
   },
   {
      year: "2026",
      title: "Ano-teste",
      desc: "CBS de 0,9% e IBS de 0,1% destacados na nota, sem recolhimento para quem cumpre as obrigações acessórias. A LC 227 institui o Comitê Gestor do IBS.",
   },
   {
      year: "2027",
      title: "CBS em vigor",
      desc: "Extinção do PIS e da Cofins, IBS de 0,1%, início do Imposto Seletivo e IPI zerado, exceto para produtos incentivados na Zona Franca de Manaus.",
   },
   {
      year: "2029–2032",
      title: "Transição do ICMS e do ISS",
      desc: "As alíquotas de ICMS e ISS caem para 90%, 80%, 70% e 60% das atuais, ano a ano, enquanto o IBS aumenta para compensar.",
   },
   {
      year: "2033",
      title: "Modelo pleno",
      desc: "ICMS e ISS são extintos e o novo sistema passa a funcionar integralmente.",
   },
];

export const reforma_faqs: ReformaFaq[] = [
   {
      question: "O que muda para minha empresa em 2027?",
      answer: "A partir de janeiro de 2027, a CBS passa a ser cobrada de forma efetiva e o PIS e a Cofins são extintos. O Senado fixou a alíquota de referência da CBS em 10,5% para 2027 (Resolução do Senado Federal nº 61/2026); em 2027 e 2028, a alíquota da CBS é reduzida em 0,1 ponto percentual, enquanto o IBS é cobrado à alíquota de 0,1% (0,05% estadual e 0,05% municipal). O IPI é zerado para a maioria dos produtos (exceto os que têm industrialização incentivada na Zona Franca de Manaus) e o Imposto Seletivo começa a incidir sobre bens e serviços prejudiciais à saúde ou ao meio ambiente.",
   },
   {
      question: "Precisei pagar CBS e IBS em 2026?",
      answer: "Em 2026, ano de teste, a CBS (0,9%) e o IBS (0,1%) foram destacados nos documentos fiscais, mas as empresas que cumpriram as obrigações acessórias ficaram dispensadas do recolhimento e continuaram pagando PIS e Cofins normalmente. Essas alíquotas de teste não se aplicaram às empresas do Simples Nacional. O objetivo foi testar sistemas, notas fiscais e a apuração antes da cobrança efetiva.",
   },
   {
      question: "Empresas do Simples Nacional são afetadas?",
      answer: "Sim. O Simples Nacional continua existindo, e a CBS e o IBS passam a compor o regime unificado a partir de 2027. Quem vende para outras empresas pode optar por recolher esses tributos pelo regime regular, fora da guia do Simples, para gerar crédito integral ao cliente. A opção é feita em setembro ou em março, vale por semestre e precisa de simulação, pois pode elevar a carga da própria empresa. O MEI continua recolhendo valores fixos mensais e não tem essa opção.",
   },
   {
      question: "O que é split payment?",
      answer: "É um mecanismo de recolhimento em que o valor da CBS e do IBS é separado automaticamente no momento do pagamento eletrônico (como cartão, Pix e boleto) e enviado ao fisco, enquanto o restante vai para a empresa. A implantação é gradual, em etapas definidas pela Receita Federal e pelo Comitê Gestor do IBS, e tende a afetar o fluxo de caixa; por isso, vale planejar com antecedência.",
   },
   {
      question: "Como a Zambon pode ajudar na transição?",
      answer: "Acompanhamos a legislação e a regulamentação, simulamos o impacto da CBS e do IBS no seu preço e na sua margem, orientamos a adequação de notas fiscais e sistemas, analisamos a melhor opção no Simples Nacional e revisamos com você contratos e fornecedores. Cada recomendação considera a realidade do seu negócio.",
   },
];
