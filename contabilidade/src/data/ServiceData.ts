import { StaticImageData } from "next/image";

import img_gestao from "@/assets/img/zambon/gestao.jpg";
import img_mei from "@/assets/img/zambon/mei.jpg";
import img_empreendedora from "@/assets/img/zambon/empreendedora.jpg";
import img_troca_contador from "@/assets/img/zambon/hero-troca-de-contador.jpg";
import img_padaria from "@/assets/img/zambon/sobre-padaria-familia.jpg";
import img_atendimento from "@/assets/img/zambon/hero-atendimento-escritorio.jpg";
import img_produtora_rural from "@/assets/img/zambon/produtora-rural-envio-documentos.jpg";
import img_caixa_mercado from "@/assets/img/zambon/reforma-caixa-mercado.jpg";
import img_metalurgica from "@/assets/img/zambon/reforma-b2b-metalurgica.jpg";
import img_comercio from "@/assets/img/zambon/reforma-comercio-abrindo.jpg";
import img_equipe_restaurante from "@/assets/img/zambon/escala-equipe-restaurante.jpg";
import img_previdencia from "@/assets/img/zambon/previdencia-casal-documentos.jpg";
import img_irpf from "@/assets/img/zambon/irpf-familia-recibos.jpg";
import img_folha_admissao from "@/assets/img/zambon/folha-pagamento-admissao.jpg";
import img_orientacao from "@/assets/img/zambon/orientacao-contadora-cliente.jpg";

// Afirmações legais, tributárias e previdenciárias conferidas em fontes oficiais em 15/12/2026:
// - LC 123/2006 (Simples Nacional), texto compilado: arts. 3º, 14, 16, 18 (§§ 5º-B, 5º-C, 5º-D, 5º-I, 5º-J,
//   5º-M e 24 — Fator R), 18-A (§§ 1º, 2º, 4º, 7º e 10 — limite e desenquadramento do MEI), 18-C, 25, 26,
//   27, 35 e 68: https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm
// - LC 238/2026 (novo teto e empregados do MEI): https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp238.htm
//   → R$ 81 mil até 31/12/2026; R$ 110 mil no ano-calendário de 2027; R$ 140 mil a partir de 1º/01/2028;
//     até 2 empregados a partir de 1º/01/2027 (art. 10).
// - Portal do Empreendedor (desenquadramento do MEI, excesso de até 20% e acima de 20%):
//   https://www.gov.br/empresas-e-negocios/pt-br/empreendedor/servicos-para-mei/quero-crescer-desenquadramento
// - Código Civil, arts. 998, 1.052, 1.150, 1.179, 1.180 e 1.194:
//   https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm
// - ECD (obrigados, dispensa do Simples Nacional e prazo):
//   https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/perguntas-frequentes/sped/ecd/ecd
//   https://www.gov.br/pt-br/servicos/entregar-escrituracao-contabil-digital
// - Obrigações acessórias (DASN-Simei, DCTFWeb, Defis, ECF, EFD-Contribuições):
//   https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/janeiro/receita-federal-convoca-pessoas-juridicas-que-deixaram-de-entregar-obrigacoes-acessorias-a-se-regularizarem-1
// - Lei 9.430/1996, art. 26 (opção anual pelo lucro presumido): https://www.planalto.gov.br/ccivil_03/leis/l9430.htm
// - Lei 13.988/2020 (transação tributária): https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l13988.htm
// - EC 132/2023, ADCT arts. 125 a 129 (cronograma da Reforma Tributária):
//   https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm
// - Lei 15.270/2025 (redução do IRPF até R$ 5 mil/R$ 7.350, retenção sobre dividendos e tributação mínima):
//   https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15270.htm
// - Lei 9.250/1995, art. 8º (deduções do IRPF): https://www.planalto.gov.br/ccivil_03/leis/l9250.htm
// - IRPF 2026 (prazo de 23/03 a 29/05/2026; nova isenção só na declaração de 2027):
//   https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/marco/receita-federal-anuncia-regras-para-declaracao-do-imposto-de-renda-da-pessoa-fisica-2026
//   https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda
// - EC 103/2019, arts. 3º, 15 a 20 (Reforma da Previdência):
//   https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc103.htm
// - Lei 8.212/1991, arts. 12, V, "f", e 28, III (contribuição do sócio sobre o pró-labore):
//   https://www.planalto.gov.br/ccivil_03/leis/l8212cons.htm
// - Lei 8.213/1991, art. 29-A (CNIS): https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm
// - Lei 8.906/1994, art. 15 (registro da sociedade de advogados na OAB): https://www.planalto.gov.br/ccivil_03/leis/l8906.htm
// - Lei 11.598/2007, art. 4º (Redesim — pesquisas prévias): https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/lei/l11598.htm
// Revisar em janeiro de 2027 (teto do MEI de R$ 110 mil e até 2 empregados) e em janeiro de 2028 (teto de R$ 140 mil).

export interface ServiceFaq {
   question: string;
   answer: string;
}

export interface ServiceBenefit {
   title: string;
   desc: string;
}

export interface ServiceStep {
   title: string;
   desc: string;
}

export interface ServiceItem {
   id: number;
   slug: string; // rota: /servicos/[slug]
   icon: string; // classe flaticon do template
   title: string; // nome completo do serviço
   sidebar_subject?: string; // opcional: como o serviço aparece no meio de frases (ex.: "a migração de MEI para ME")
   badge?: string; // selo opcional (ex.: "Novo | Recomendado")
   desc: string; // resumo para os cards (até ~150 caracteres)
   thumb: StaticImageData; // imagem principal da página de detalhes
   thumb_alt: string; // descrição da foto principal (acessibilidade e compartilhamento)
   thumb_position?: string; // opcional: object-position da foto principal (ex.: "50% 30%"), para não cortar rostos
   benefit_img: StaticImageData; // imagem do bloco de benefícios
   benefit_position?: string; // opcional: object-position da foto dos benefícios
   heading: string; // título H2 da página de detalhes
   lead: string; // parágrafo de destaque (negrito) logo abaixo do título
   paragraphs: string[]; // 1 a 2 parágrafos de texto corrido
   steps?: ServiceStep[]; // opcional: "Como funciona", de 3 a 5 etapas em ordem
   checklist: string[]; // 4 itens com check (entregas / o que está incluso)
   benefits_title: string; // título do bloco de benefícios
   benefits_text: string; // texto do bloco de benefícios
   benefits: ServiceBenefit[]; // exatamente 2 benefícios (cards com ícone)
   faqs: ServiceFaq[]; // perguntas frequentes (o acordeão exibe quantas houver)
   cta_label: string; // texto do botão de ação exibido no conteúdo da página do serviço
   whatsapp_message: string; // mensagem pré-preenchida do WhatsApp para este serviço
   local_page?: { text: string; label: string; href: string }; // opcional: chamada para uma página local (ex.: landing page de Erechim)
   seo_title: string;
   seo_description: string;
}

const service_data: ServiceItem[] = [
   {
      id: 1,
      slug: "contabilidade-completa",
      icon: "flaticon-document",
      title: "Contabilidade Completa",
      desc: "Registros contábeis, guias de impostos e livros digitais da sua empresa em dia, com prazos acompanhados e informação clara para decidir.",
      thumb: img_gestao,
      thumb_alt: "Profissionais analisando gráficos e relatórios financeiros impressos ao lado de um notebook",
      benefit_img: img_produtora_rural,
      heading: "Contabilidade completa para sua empresa crescer com segurança",
      lead: "Cuidamos de toda a rotina contábil do seu negócio: registros contábeis, guias de impostos e livros digitais entregues em dia, para você se concentrar no que realmente importa — vender, atender bem e crescer.",
      paragraphs: [
         "Na Zambon Contabilidade, cada lançamento é feito com método e conferência. Registramos todas as movimentações da empresa, conciliamos as contas bancárias, apuramos os tributos e enviamos as guias de pagamento com antecedência, sempre com valores e vencimentos claros. Nada de surpresa no fim do mês.",
         "Também cuidamos da escrituração contábil exigida pela legislação — com o Livro Diário e o Livro Razão em formato digital e a ECD (SPED Contábil), quando a empresa é obrigada a entregá-la —, além de balancetes, balanço patrimonial e DRE. São esses relatórios que mostram, de forma simples, quanto a sua empresa fatura, gasta e lucra, e que bancos, parceiros e órgãos públicos pedem justamente quando você mais precisa.",
      ],
      steps: [
         {
            title: "Você envia os documentos",
            desc: "Notas, extratos e comprovantes chegam pelo Portal do Cliente ou pelos nossos canais; integrações bancárias reduzem o trabalho manual.",
         },
         {
            title: "Nós registramos e apuramos",
            desc: "Fazemos os lançamentos, a conciliação bancária e a apuração dos impostos do mês.",
         },
         {
            title: "Guias com antecedência",
            desc: "Você recebe as guias com valores e vencimentos explicados, a tempo de organizar o caixa.",
         },
         {
            title: "Obrigações e relatórios",
            desc: "Entregamos as declarações exigidas e disponibilizamos balancetes, balanço e DRE para apoiar suas decisões.",
         },
      ],
      checklist: [
         "Registros contábeis e conciliação bancária mensal",
         "Apuração dos impostos e entrega das guias com antecedência",
         "Livro Diário e Livro Razão digitais e ECD (SPED Contábil), quando obrigatória",
         "Balancetes, balanço patrimonial e DRE para apoiar suas decisões",
      ],
      benefits_title: "Mais tranquilidade e informação para decidir",
      benefits_text: "Com a contabilidade em dia, sua empresa evita multas, mantém as certidões regulares e ganha uma visão real dos números — a base para pedir crédito, negociar com fornecedores e planejar o próximo passo.",
      benefits: [
         {
            title: "Prazos sob controle",
            desc: "Acompanhamos o calendário de obrigações e enviamos guias e documentos com antecedência, para evitar correria e multas por atraso.",
         },
         {
            title: "Números claros e confiáveis",
            desc: "Relatórios explicados em linguagem simples, para você entender a saúde financeira do negócio e decidir com segurança.",
         },
      ],
      faqs: [
         {
            question: "Para quem é a contabilidade completa?",
            answer: "Para microempresas, empresas de pequeno e médio porte e profissionais que atuam como pessoa jurídica (no comércio, na prestação de serviços, em bares e restaurantes, no e-commerce ou em consultórios e escritórios) e que querem a rotina contábil e fiscal em dia, com alguém próximo para orientar.",
         },
         {
            question: "O que está incluído na contabilidade completa?",
            answer: "Os registros contábeis de todas as movimentações, a conciliação bancária, a apuração dos impostos com envio das guias, os livros digitais (Livro Diário e Livro Razão), a ECD quando obrigatória — empresas do Simples Nacional, por exemplo, são dispensadas dela — e os demonstrativos, como balancete, balanço patrimonial e DRE. O escopo é ajustado ao porte e ao regime tributário da sua empresa.",
         },
         {
            question: "Empresa do Simples Nacional precisa ter contabilidade?",
            answer: "Em regra, sim. O Código Civil obriga o empresário e a sociedade empresária a manter contabilidade regular e a levantar o balanço anual; a dispensa vale apenas para o pequeno empresário, isto é, o empresário individual com faturamento dentro do limite do MEI. A Lei do Simples Nacional também exige o livro-caixa com toda a movimentação financeira e bancária. Além disso, com a escrituração contábil em dia, a empresa pode comprovar e distribuir aos sócios, com isenção de Imposto de Renda, um lucro maior que o valor presumido pela lei, e ganha credibilidade perante bancos e parceiros.",
         },
         {
            question: "Como envio os documentos para a Zambon?",
            answer: "De forma digital, pelo Portal do Cliente e pelos nossos canais de atendimento. Também é possível integrar a conta bancária e o emissor de notas fiscais, o que reduz o trabalho manual e o risco de algum documento ficar para trás.",
         },
         {
            question: "Quando recebo as guias de impostos?",
            answer: "Enviamos as guias com antecedência ao vencimento, com orientação sobre valores e datas. Assim você organiza o caixa e evita os juros e as multas cobrados sobre pagamentos em atraso.",
         },
         {
            question: "Vocês atendem empresas de outras cidades?",
            answer: "Sim. Nosso escritório fica em Erechim (RS), onde atendemos presencialmente, e acompanhamos empresas de outras cidades de forma on-line, com o mesmo cuidado e agilidade.",
         },
         {
            question: "O que fica por minha conta e o que fica com a Zambon?",
            answer: "Você emite as notas fiscais, envia os documentos do mês (notas de compra, extratos e comprovantes) e paga as guias. A Zambon faz os registros contábeis, a conciliação, a apuração dos impostos, as guias, as declarações obrigatórias e os relatórios, e avisa você sobre prazos e pendências.",
         },
         // TODO: confirmar com o cliente se a Folha de Pagamento entra no mesmo contrato da contabilidade ou é cobrada à parte.
         {
            question: "A Zambon cuida da folha de pagamento e do pró-labore?",
            answer: "Sim, pelo nosso serviço de Folha de Pagamento: cuidamos da folha dos funcionários, do pró-labore dos sócios, dos encargos e das informações ao eSocial, ao FGTS Digital e à DCTFWeb. Na proposta, deixamos claro o que entra no seu contrato, conforme o número de funcionários.",
         },
      ],
      cta_label: "Quero a contabilidade da minha empresa em dia",
      whatsapp_message: "Olá! Gostaria de saber mais sobre o serviço de Contabilidade Completa da Zambon.",
      seo_title: "Contabilidade Completa | Zambon Contabilidade",
      seo_description: "Registros contábeis, guias de impostos, Livro Diário, Razão e ECD (quando obrigatória) em dia. Contabilidade completa com atendimento próximo e digital.",
   },
   {
      id: 2,
      slug: "analise-de-riscos",
      icon: "flaticon-security-testing",
      title: "Análise de Riscos",
      badge: "Novo | Recomendado",
      desc: "Avaliação preventiva de passivos e diagnóstico de riscos operacionais, tributários e financeiros antes que virem prejuízo.",
      thumb: img_orientacao,
      thumb_alt: "Especialista explica um relatório impresso ao dono de uma empresa, em uma mesa de reunião",
      thumb_position: "20% 20%",
      benefit_img: img_equipe_restaurante,
      heading: "Análise de riscos: descubra os problemas antes que virem prejuízo",
      lead: "Uma avaliação preventiva que revela passivos ocultos e pontos frágeis nas áreas tributária, trabalhista, operacional e financeira da sua empresa — com um plano claro para corrigir cada um deles.",
      paragraphs: [
         "Muitos prejuízos começam pequenos: um imposto calculado de forma errada, uma obrigação acessória esquecida, uma prática trabalhista fora das regras ou um débito que ninguém acompanhou. Com o tempo, juros, multas e autuações transformam esses detalhes em valores que podem comprometer o caixa e até a continuidade do negócio.",
         "Por isso, a Análise de Riscos é o serviço que mais recomendamos hoje. Com a Reforma Tributária em transição, a fiscalização cada vez mais digital e o cruzamento automático de dados pela Receita Federal, conhecer a real situação da empresa deixou de ser opcional. Fazemos um diagnóstico completo, classificamos os riscos por prioridade e indicamos as medidas para regularizar cada ponto, sempre dentro da lei.",
      ],
      steps: [
         {
            title: "Conversa inicial",
            desc: "Entendemos o momento da empresa, as preocupações dos sócios e o objetivo da análise.",
         },
         {
            title: "Levantamento de dados",
            desc: "Reunimos débitos, parcelamentos, certidões, obrigações entregues e informações da folha de pagamento.",
         },
         {
            title: "Relatório por prioridade",
            desc: "Revisamos o enquadramento tributário, as obrigações acessórias e os riscos trabalhistas e previdenciários, e classificamos cada ponto por prioridade.",
         },
         {
            title: "Plano de regularização",
            desc: "Apresentamos o relatório em linguagem clara e combinamos com você as medidas de regularização.",
         },
      ],
      checklist: [
         "Levantamento de débitos, parcelamentos e pendências em certidões",
         "Revisão do enquadramento tributário e das obrigações acessórias entregues",
         "Avaliação dos riscos trabalhistas e previdenciários da folha de pagamento",
         "Relatório com riscos priorizados e plano de ação para regularização",
      ],
      benefits_title: "Por que a Análise de Riscos é recomendada",
      benefits_text: "Prevenir custa menos do que corrigir. O diagnóstico mostra onde a empresa está exposta, quanto isso pode custar e o que fazer primeiro, protegendo o patrimônio dos sócios e trazendo segurança para crescer, vender ou receber investimentos.",
      benefits: [
         {
            title: "Prevenção de multas e autuações",
            desc: "Identificamos falhas antes da fiscalização, quando ainda é possível corrigi-las com menor custo e, muitas vezes, por iniciativa própria.",
         },
         {
            title: "Decisões com mais segurança",
            desc: "Com os riscos mapeados, você negocia, investe, contrata ou vende a empresa sabendo exatamente onde está pisando.",
         },
      ],
      faqs: [
         {
            question: "O que é uma análise de riscos contábil?",
            answer: "É um diagnóstico preventivo da situação tributária, trabalhista, operacional e financeira da empresa. Verificamos registros, débitos, obrigações entregues e práticas internas para identificar passivos e pontos de atenção antes que gerem prejuízo.",
         },
         {
            question: "Minha empresa está em dia. Ainda assim vale a pena?",
            answer: "Sim. Muitos riscos não aparecem no dia a dia, como um enquadramento tributário inadequado, uma obrigação entregue com erro ou uma prática trabalhista fora das regras. A análise confirma o que está correto e aponta o que precisa de ajuste.",
         },
         {
            question: "Quando é mais indicado fazer a análise?",
            answer: "Ela é especialmente recomendada antes de trocar de contador, comprar ou vender uma empresa, receber um novo sócio, buscar crédito ou mudar de regime tributário. Também é uma boa prática repeti-la periodicamente, sobretudo durante a transição da Reforma Tributária.",
         },
         {
            question: "O que recebo ao final da análise?",
            answer: "Um relatório em linguagem clara, com os riscos encontrados, o grau de prioridade de cada um e as medidas recomendadas para a regularização. Nossa equipe apresenta o resultado e esclarece todas as suas dúvidas.",
         },
         {
            question: "A análise pode reduzir os impostos da empresa?",
            answer: "Pode, quando identifica oportunidades legais, como um regime tributário mais adequado ou créditos não aproveitados. Mas o foco principal é a segurança: evitar que passivos escondidos se transformem em multas e cobranças no futuro.",
         },
      ],
      cta_label: "Quero uma análise de riscos",
      whatsapp_message: "Olá! Tenho interesse na Análise de Riscos da Zambon e gostaria de entender como funciona.",
      seo_title: "Análise de Riscos Contábeis | Zambon Contabilidade",
      seo_description: "Diagnóstico preventivo de riscos tributários, trabalhistas e financeiros. Identifique passivos antes que virem prejuízo. Fale com a Zambon.",
   },
   {
      id: 3,
      slug: "planejamento-previdenciario",
      icon: "flaticon-wreath",
      title: "Planejamento Previdenciário",
      desc: "Estudo completo de tempo de contribuição, projeção de benefícios e otimização da sua aposentadoria.",
      thumb: img_previdencia,
      thumb_alt: "Casal na faixa dos 60 anos revisa carteiras de trabalho e extratos de contribuição na mesa da cozinha",
      thumb_position: "50% 35%",
      benefit_img: img_padaria,
      heading: "Planejamento previdenciário para se aposentar no momento certo",
      lead: "Analisamos todo o seu histórico de contribuições, simulamos as regras de aposentadoria aplicáveis ao seu caso e mostramos o caminho mais vantajoso para você buscar o melhor valor de benefício entre as regras a que tem direito.",
      paragraphs: [
         "Desde a Reforma da Previdência (Emenda Constitucional nº 103/2019), as regras de aposentadoria ficaram mais complexas: a regra geral passou a exigir idade mínima — 62 anos para mulheres e 65 para homens, além de um tempo mínimo de contribuição —, quem já contribuía antes da reforma pode se enquadrar em diferentes regras de transição e o cálculo do benefício também mudou. Uma decisão tomada sem planejamento — pedir a aposentadoria cedo demais ou contribuir sobre um valor inadequado — pode reduzir o benefício para o resto da vida.",
         "No planejamento previdenciário, conferimos o seu extrato do CNIS (Cadastro Nacional de Informações Sociais), identificamos períodos ausentes ou registrados com erro, projetamos o tempo de contribuição e comparamos as regras disponíveis. Para empresários e profissionais liberais, também avaliamos a melhor forma de contribuir, considerando o pró-labore e a contribuição individual.",
      ],
      steps: [
         {
            title: "Conversa inicial",
            desc: "Entendemos a sua trajetória profissional, os seus planos e as dúvidas sobre a aposentadoria.",
         },
         {
            title: "Levantamento de dados",
            desc: "Analisamos o extrato do CNIS e o histórico de contribuições, e identificamos períodos faltantes ou com inconsistências.",
         },
         {
            title: "Simulação das regras",
            desc: "Simulamos as regras de aposentadoria e de transição aplicáveis ao seu caso.",
         },
         {
            title: "Estratégia de contribuição",
            desc: "Entregamos o relatório com a projeção do benefício, a data provável e a estratégia de contribuição.",
         },
      ],
      checklist: [
         "Análise do extrato do CNIS e do histórico de contribuições",
         "Identificação de períodos faltantes ou com inconsistências",
         "Simulação das regras de aposentadoria e de transição aplicáveis",
         "Relatório com projeção do benefício, data provável e estratégia de contribuição",
      ],
      benefits_title: "Segurança para planejar o seu futuro",
      benefits_text: "Com o estudo em mãos, você sabe quando poderá se aposentar, quanto deve receber e o que fazer até lá — evitando contribuições desnecessárias e decisões que diminuam o valor do benefício.",
      benefits: [
         {
            title: "O benefício mais vantajoso",
            desc: "Comparamos as regras disponíveis para indicar a que oferece o resultado mais vantajoso no seu caso, dentro da legislação.",
         },
         {
            title: "Contribuições sem desperdício",
            desc: "Orientamos quanto e como contribuir, para você não pagar a mais sem retorno nem a menos e comprometer o benefício futuro.",
         },
      ],
      faqs: [
         {
            question: "O que é planejamento previdenciário?",
            answer: "É um estudo da sua vida contributiva que projeta quando você poderá se aposentar e qual será o valor estimado do benefício. Com ele, você toma decisões com antecedência e evita surpresas na hora de pedir a aposentadoria.",
         },
         {
            question: "Em que momento devo fazer o planejamento?",
            answer: "Quanto antes, melhor, mas ele é ainda mais importante para quem está a poucos anos de se aposentar. Nessa fase, ainda há tempo para corrigir registros, ajustar contribuições e escolher a regra mais vantajosa.",
         },
         {
            question: "Sou empresário. Como devo contribuir para o INSS?",
            answer: "O sócio que recebe pró-labore é segurado obrigatório do INSS, como contribuinte individual, e contribui sobre o valor retirado, até o teto de contribuição. Como essa base influencia o benefício futuro, analisamos o equilíbrio entre o custo da contribuição hoje e o retorno na aposentadoria.",
         },
         {
            question: "O que acontece se houver erro no meu CNIS?",
            answer: "Períodos ausentes ou com dados incorretos podem atrasar a aposentadoria ou reduzir o valor do benefício. No planejamento, identificamos essas falhas e orientamos sobre os documentos necessários para solicitar a correção junto ao INSS.",
         },
         {
            question: "A Reforma da Previdência me afeta se já contribuo há muitos anos?",
            answer: "Provavelmente sim. Quem já contribuía antes da reforma, que entrou em vigor em novembro de 2019, pode se enquadrar em uma das regras de transição, cada uma com requisitos e formas de cálculo diferentes. Já quem cumpriu todos os requisitos antes da reforma tem direito adquirido às regras anteriores, a qualquer tempo. O planejamento compara todas as possibilidades para indicar a mais vantajosa.",
         },
      ],
      cta_label: "Quero planejar minha aposentadoria",
      whatsapp_message: "Olá! Gostaria de fazer um Planejamento Previdenciário com a Zambon.",
      seo_title: "Planejamento Previdenciário | Zambon Contabilidade",
      seo_description: "Análise do CNIS, tempo de contribuição e simulação das regras de aposentadoria para buscar o melhor benefício. Planeje seu futuro com a Zambon.",
   },
   {
      id: 4,
      slug: "declaracao-de-imposto-de-renda",
      icon: "flaticon-test",
      title: "Declaração de Imposto de Renda",
      desc: "Elaboração, revisão e transmissão da Declaração de Ajuste Anual (IRPF), com análise completa de deduções.",
      thumb: img_irpf,
      thumb_alt: "Pai organiza recibos e comprovantes para a declaração do Imposto de Renda na mesa de casa, ao lado da filha",
      thumb_position: "55% 20%",
      benefit_img: img_produtora_rural,
      heading: "Imposto de Renda feito com cuidado, do início ao fim",
      lead: "Elaboramos, revisamos e transmitimos a sua Declaração de Ajuste Anual do IRPF, aproveitando todas as deduções permitidas por lei e reduzindo o risco de cair na malha fina.",
      paragraphs: [
         "Rendimentos de mais de uma fonte, aluguéis, investimentos, compra e venda de bens, dependentes, despesas médicas e com educação: cada informação precisa estar no lugar certo. Conferimos os informes de rendimentos, cruzamos os dados com a declaração pré-preenchida da Receita Federal e escolhemos o modelo de declaração — completo ou simplificado — mais vantajoso para você.",
         "Para profissionais liberais e sócios de empresas, olhamos além da declaração: verificamos o carnê-leão, os lucros e dividendos recebidos, o pró-labore e a evolução patrimonial, para que tudo esteja coerente com a contabilidade da empresa. Depois da entrega, acompanhamos o processamento e orientamos você caso surja alguma pendência.",
      ],
      steps: [
         {
            title: "Lista de documentos",
            desc: "Enviamos uma relação personalizada do que separar, de acordo com a sua situação.",
         },
         {
            title: "Envio digital",
            desc: "Você manda informes e comprovantes pelo Portal do Cliente, WhatsApp ou e-mail, ou entrega no escritório.",
         },
         {
            title: "Conferência e simulação",
            desc: "Cruzamos os dados com a declaração pré-preenchida e comparamos os modelos completo e simplificado.",
         },
         {
            title: "Transmissão e acompanhamento",
            desc: "Apresentamos o resultado antes de transmitir, enviamos o recibo e o DARF, se houver, e acompanhamos o processamento.",
         },
      ],
      checklist: [
         "Conferência de informes de rendimentos, bens, dívidas e dependentes",
         "Análise das deduções e escolha do modelo de declaração mais vantajoso",
         "Transmissão dentro do prazo e emissão do DARF, se houver imposto a pagar",
         "Acompanhamento da restituição e orientação em caso de pendências",
      ],
      benefits_title: "Tranquilidade no prazo e no resultado",
      benefits_text: "Uma declaração bem-feita evita multas, cobranças e a dor de cabeça da malha fina — e pode aumentar a restituição ou reduzir o imposto a pagar, sempre dentro do que a lei permite.",
      benefits: [
         {
            title: "Deduções bem aproveitadas",
            desc: "Analisamos despesas com saúde (dedutíveis sem limite de valor), educação (até o limite anual por pessoa), dependentes e previdência para que nenhuma dedução permitida fique de fora.",
         },
         {
            title: "Menos risco de malha fina",
            desc: "Cruzamos as informações com os dados da Receita Federal antes da entrega, evitando divergências que levam à retenção da declaração.",
         },
      ],
      faqs: [
         {
            question: "Quem é obrigado a declarar o Imposto de Renda?",
            answer: "Os critérios de obrigatoriedade são definidos todos os anos pela Receita Federal e consideram, entre outros pontos, o valor dos rendimentos recebidos, o patrimônio e as operações em bolsa de valores. Mesmo quem não é obrigado pode declarar para receber a restituição do imposto retido. Fazemos essa verificação para você.",
         },
         {
            question: "Quais documentos preciso separar?",
            answer: "Informes de rendimentos de empregadores, bancos e corretoras, comprovantes de despesas médicas e com educação, documentos de compra e venda de bens e a declaração do ano anterior. Enviamos uma lista personalizada de acordo com a sua situação.",
         },
         {
            question: "Qual é o prazo de entrega da declaração?",
            answer: "O prazo é definido todos os anos pela Receita Federal. Em 2026, a declaração (referente aos rendimentos de 2025) pôde ser entregue de 23 de março a 29 de maio. Para quem é obrigado a declarar, a entrega fora do prazo gera multa por atraso, por isso recomendamos começar assim que os informes de rendimentos estiverem disponíveis.",
         },
         {
            question: "Caí na malha fina. Vocês podem ajudar?",
            answer: "Sim. Analisamos o motivo da pendência, verificamos se houve erro na declaração e, quando necessário, preparamos a declaração retificadora. Também orientamos sobre os documentos que devem ser apresentados à Receita Federal.",
         },
         {
            question: "As mudanças recentes no Imposto de Renda me afetam?",
            answer: "É bem possível. Desde janeiro de 2026, a Lei nº 15.270/2025 zerou o imposto mensal para quem recebe até R$ 5 mil por mês em rendimentos tributáveis e reduziu o imposto, de forma gradual, para rendimentos de até R$ 7.350 mensais. A lei também criou a retenção de 10% sobre lucros e dividendos acima de R$ 50 mil por mês pagos por uma mesma empresa a uma mesma pessoa e uma tributação mínima para quem recebe mais de R$ 600 mil por ano. Essas regras valem para os rendimentos de 2026 e aparecem na declaração de 2027 — a declaração entregue em 2026, sobre os rendimentos de 2025, ainda seguiu as regras anteriores. Analisamos o seu caso para mostrar como as mudanças afetam você.",
         },
         {
            question: "Como envio os documentos?",
            answer: "Como preferir: pelo Portal do Cliente, por WhatsApp, por e-mail ou entregando no escritório, em Erechim. Antes, enviamos uma lista personalizada para você saber exatamente o que separar.",
         },
         {
            question: "Posso me organizar antes de a Receita Federal abrir o prazo?",
            answer: "Sim, e é o ideal. Separar recibos médicos, comprovantes de educação, documentos de compra e venda de bens e a declaração do ano anterior adianta o trabalho. As regras e o prazo da declaração de 2027 serão definidos pela Receita Federal, e começamos assim que os informes de rendimentos estiverem disponíveis.",
         },
      ],
      cta_label: "Quero declarar com a Zambon",
      whatsapp_message: "Olá! Quero ajuda com a minha Declaração de Imposto de Renda.",
      seo_title: "Declaração de Imposto de Renda em Erechim | Zambon",
      seo_description: "Elaboração, revisão e envio da declaração do IRPF com análise de deduções e conferência dos dados da Receita Federal. Declare com a Zambon.",
   },
   {
      id: 5,
      slug: "consultoria-especializada",
      icon: "flaticon-inspiration",
      title: "Consultoria Especializada",
      desc: "Orientação técnica personalizada para decisões estratégicas e estruturação societária do seu negócio.",
      thumb: img_atendimento,
      thumb_alt: "Contadora atende um casal de jovens empreendedores em um escritório simples, mostrando informações no notebook",
      thumb_position: "50% 35%",
      benefit_img: img_metalurgica,
      heading: "Consultoria especializada para decisões estratégicas",
      lead: "Orientação técnica e personalizada para você decidir com base em números e na legislação: estrutura societária, regime tributário, distribuição de lucros, expansão e novos investimentos.",
      paragraphs: [
         "Abrir uma filial, receber um sócio, separar o patrimônio pessoal do empresarial, definir pró-labore e distribuição de lucros: decisões como essas têm impacto direto nos impostos, no caixa e na segurança dos sócios. Na consultoria, analisamos o cenário do seu negócio e apresentamos alternativas com prós, contras e custos, para que a escolha seja sua — e bem informada.",
         "Também apoiamos a estruturação societária: escolha do tipo de sociedade, alterações contratuais, organização das quotas e, quando faz sentido, a criação de holdings para a gestão do patrimônio e o planejamento sucessório. Tudo acompanhado de perto pela equipe que já conhece a contabilidade da sua empresa.",
      ],
      steps: [
         {
            title: "Conversa inicial",
            desc: "Entendemos a decisão que você precisa tomar e os objetivos do negócio.",
         },
         {
            title: "Levantamento de dados",
            desc: "Reunimos os números da empresa e fazemos o diagnóstico dos indicadores financeiros.",
         },
         {
            title: "Cenários comparados",
            desc: "Comparamos cenários de estrutura societária, pró-labore, distribuição de lucros, regime tributário ou investimento, com prós, contras e custos.",
         },
         {
            title: "Decisão e implantação",
            desc: "Apresentamos as alternativas e acompanhamos a implantação da opção escolhida.",
         },
      ],
      checklist: [
         "Diagnóstico do negócio e dos indicadores financeiros",
         "Estruturação e reorganização societária",
         "Análise de pró-labore, distribuição de lucros e regime tributário",
         "Estudos de viabilidade para expansão e novos investimentos",
      ],
      benefits_title: "Estratégia com base em dados e na lei",
      benefits_text: "Você ganha um parceiro que entende o seu negócio e traduz a legislação em recomendações práticas, ajudando a empresa a crescer de forma sustentável e com menos riscos.",
      benefits: [
         {
            title: "Decisões mais seguras",
            desc: "Cada recomendação vem acompanhada de números, cenários e impactos tributários, para você decidir com clareza.",
         },
         {
            title: "Estrutura preparada para crescer",
            desc: "Organizamos a sociedade e o patrimônio para apoiar a expansão, a entrada de novos sócios e a sucessão do negócio.",
         },
      ],
      faqs: [
         {
            question: "Para quem é indicada a consultoria especializada?",
            answer: "Para empresários que estão diante de uma decisão importante — expandir, investir, mudar de regime tributário ou reorganizar a sociedade — ou que querem entender melhor os números do negócio para crescer com segurança.",
         },
         {
            question: "Qual a diferença entre a contabilidade do dia a dia e a consultoria?",
            answer: "A contabilidade registra as operações e cumpre as obrigações; a consultoria usa essas informações para orientar o futuro. Nela, analisamos cenários, comparamos alternativas e recomendamos o melhor caminho para objetivos específicos da empresa.",
         },
         {
            question: "Vale a pena criar uma holding?",
            answer: "Depende do patrimônio, da composição familiar e dos objetivos de cada caso. A holding pode facilitar a gestão de bens e o planejamento sucessório, mas tem custos e obrigações próprias. Fazemos a análise para indicar se ela faz sentido para você.",
         },
         {
            question: "As novas regras de tributação de dividendos afetam minha empresa?",
            answer: "Podem afetar. Desde janeiro de 2026, a Lei nº 15.270/2025 exige a retenção de 10% de Imposto de Renda na fonte quando uma mesma empresa paga a uma mesma pessoa física mais de R$ 50 mil em lucros e dividendos no mesmo mês (ficam fora dessa retenção os lucros apurados até 2025 cuja distribuição tenha sido aprovada até 31/12/2025 e que sejam pagos nos termos previstos no ato de aprovação). Para quem recebe mais de R$ 600 mil por ano, há ainda uma tributação mínima, apurada na declaração de ajuste a partir de 2027. Revisamos a forma de remuneração dos sócios — pró-labore e lucros — para manter a empresa em conformidade e evitar custos desnecessários.",
         },
         {
            question: "A consultoria é presencial ou on-line?",
            answer: "Pode ser das duas formas: presencialmente, em nosso escritório em Erechim (RS), ou on-line, por videochamada. O importante é que você tenha acesso direto aos especialistas que cuidam do seu caso.",
         },
      ],
      cta_label: "Quero agendar uma consultoria",
      whatsapp_message: "Olá! Gostaria de agendar uma Consultoria Especializada com a Zambon.",
      seo_title: "Consultoria Contábil Especializada | Zambon Contabilidade",
      seo_description: "Orientação personalizada para decisões estratégicas, estruturação societária, holding, pró-labore e distribuição de lucros. Fale com a Zambon.",
   },
   {
      id: 6,
      slug: "gestao-fiscal-e-tributaria",
      icon: "flaticon-profit-margin",
      title: "Gestão Fiscal e Tributária",
      desc: "Apuração de impostos, conformidade fiscal, planejamento tributário e cumprimento das obrigações acessórias.",
      thumb: img_caixa_mercado,
      thumb_alt: "Operadora de caixa entrega o cupom fiscal a um cliente que paga com cartão em um mercado de bairro",
      thumb_position: "40% 30%",
      benefit_img: img_gestao,
      heading: "Gestão fiscal e tributária: impostos em dia e na medida certa",
      lead: "Apuramos os seus tributos, cumprimos todas as obrigações acessórias e buscamos, dentro da lei, a forma mais eficiente de tributação para a sua empresa.",
      paragraphs: [
         "O sistema tributário brasileiro é reconhecidamente complexo, e a Reforma Tributária, com a transição gradual para a CBS e o IBS até 2033, torna o acompanhamento técnico ainda mais importante. Um enquadramento inadequado ou uma obrigação entregue com erro pode significar imposto pago a mais, multas e restrições no CNPJ.",
         "Nossa equipe cuida da apuração dos impostos federais, estaduais e municipais, da escrituração fiscal e da entrega das declarações exigidas pelo Fisco. Além disso, fazemos o planejamento tributário: avaliamos periodicamente se o Simples Nacional, o Lucro Presumido ou o Lucro Real é o regime mais vantajoso e identificamos oportunidades legais de economia.",
      ],
      steps: [
         {
            title: "Conversa inicial",
            desc: "Entendemos as atividades da empresa, o regime atual e as suas dúvidas sobre impostos.",
         },
         {
            title: "Levantamento de dados",
            desc: "Conferimos faturamento, notas, apurações, obrigações acessórias entregues e certidões.",
         },
         {
            title: "Comparação de regimes",
            desc: "Simulamos os regimes tributários e apontamos pendências fiscais e oportunidades legais de economia.",
         },
         {
            title: "Rotina fiscal assumida",
            desc: "Apresentamos as recomendações e assumimos a rotina de apuração, escrituração e entrega das obrigações.",
         },
      ],
      checklist: [
         "Apuração de impostos federais, estaduais e municipais",
         "Escrituração fiscal e entrega das obrigações acessórias",
         "Planejamento tributário e análise do regime mais vantajoso",
         "Monitoramento de certidões negativas e pendências fiscais",
      ],
      benefits_title: "Conformidade fiscal com eficiência tributária",
      benefits_text: "Com uma gestão fiscal profissional, sua empresa paga o imposto correto, evita autuações e mantém o CNPJ regular para vender, participar de licitações e obter crédito.",
      benefits: [
         {
            title: "Economia dentro da lei",
            desc: "O planejamento tributário pode reduzir a carga de impostos por meio de escolhas legais, como o regime e o enquadramento mais adequados.",
         },
         {
            title: "Preparação para a Reforma Tributária",
            desc: "Acompanhamos a transição para a CBS e o IBS e orientamos sobre os impactos em preços, créditos e obrigações da sua empresa.",
         },
      ],
      faqs: [
         {
            question: "O que são obrigações acessórias?",
            answer: "São declarações e registros que a empresa precisa enviar ao Fisco além de pagar os impostos, como a DCTFWeb, a Defis (no Simples Nacional), a ECF e a EFD-Contribuições, entre outras, conforme o regime e a atividade. Elas informam ao governo as operações realizadas, e a falta de entrega, o atraso ou o erro podem gerar multa.",
         },
         {
            question: "Qual é o melhor regime tributário para minha empresa?",
            answer: "Depende do faturamento, da atividade, da margem de lucro e da folha de pagamento. Simulamos os cenários no Simples Nacional, no Lucro Presumido e no Lucro Real para indicar a opção mais vantajosa. Em regra, a escolha vale para o ano inteiro. A opção pelo Simples Nacional é irretratável durante o ano-calendário, e o prazo para as empresas em atividade é definido pelo Comitê Gestor do Simples Nacional: para 2027, foi de 1º de setembro a 15 de outubro de 2026 (Resolução CGSN nº 194/2026). No Lucro Presumido, a opção é feita com o pagamento da primeira quota do imposto do ano.",
         },
         {
            question: "Planejamento tributário é legal?",
            answer: "Sim. O planejamento tributário utiliza alternativas previstas na própria legislação para reduzir ou adiar o pagamento de tributos. É bem diferente de sonegação: tudo é feito com transparência e fundamentação legal.",
         },
         {
            question: "Como a Reforma Tributária vai afetar minha empresa?",
            answer: "A Reforma substitui PIS, Cofins, ICMS e ISS pela CBS e pelo IBS. Em 2026, os novos tributos começaram com alíquotas de teste; em 2027, a CBS passa a ser cobrada, PIS e Cofins são extintos, começa o Imposto Seletivo e o IPI tem as alíquotas reduzidas a zero (exceto para produtos com industrialização incentivada na Zona Franca de Manaus). De 2029 a 2032, ICMS e ISS diminuem gradualmente e, em 2033, são extintos, com o novo modelo em funcionamento pleno. Os impactos variam conforme o setor, o regime e o perfil dos clientes, por isso avaliamos cada caso individualmente.",
         },
         {
            question: "Minha empresa tem débitos fiscais. O que fazer?",
            answer: "O primeiro passo é levantar todos os débitos e verificar as opções de regularização disponíveis, como parcelamentos e a transação tributária prevista em lei. Regularizar o quanto antes evita o aumento de juros e multas e permite voltar a emitir as certidões negativas.",
         },
      ],
      cta_label: "Quero revisar meus impostos",
      whatsapp_message: "Olá! Gostaria de saber mais sobre a Gestão Fiscal e Tributária da Zambon.",
      seo_title: "Gestão Fiscal e Tributária | Zambon Contabilidade",
      seo_description: "Apuração de impostos, obrigações acessórias, planejamento tributário e preparação para a Reforma Tributária. Pague o imposto certo com a Zambon.",
   },
   {
      id: 10,
      slug: "folha-de-pagamento",
      icon: "flaticon-folder",
      title: "Folha de Pagamento",
      sidebar_subject: "a folha de pagamento e o departamento pessoal",
      desc: "Admissões, folha mensal, férias, 13º salário, rescisões e eSocial em dia, com portal para contratações e aplicativo de recibos para os funcionários.",
      thumb: img_folha_admissao,
      thumb_alt: "Responsável pelo departamento pessoal entrega o formulário de admissão a um novo funcionário, que assina o documento",
      benefit_img: img_orientacao,
      benefit_position: "10% center",
      heading: "Folha de pagamento e departamento pessoal em dia e sem correria",
      lead: "As rotinas do departamento pessoal são complexas, por isso cuidamos de tudo — da admissão à rescisão, passando pela folha mensal, pelas férias e pelo 13º salário — e oferecemos um portal que facilita a contratação e a demissão de funcionários, evitando erros na apuração das verbas trabalhistas.",
      paragraphs: [
         "Todo mês, a folha de pagamento reúne salários, horas extras, adicionais, faltas, descontos e encargos, além do envio de informações ao governo. Um detalhe esquecido pode virar diferença no salário do funcionário, multa ou passivo trabalhista. Na Zambon, calculamos a folha com conferência, enviamos os recibos e as guias com antecedência e acompanhamos as mudanças da legislação e da convenção coletiva da sua categoria.",
         "Também cuidamos das informações exigidas pelo governo: os eventos do eSocial, a guia do FGTS Digital e a DCTFWeb, que reúne as contribuições previdenciárias. Pelo nosso portal, você informa admissões e desligamentos com segurança, e seus funcionários consultam os recibos de salário e os avisos da empresa em um aplicativo exclusivo para clientes da Zambon.",
      ],
      steps: [
         {
            title: "Cadastro da equipe",
            desc: "Reunimos os dados da empresa e dos funcionários e conferimos contratos, jornadas e a convenção coletiva da categoria.",
         },
         {
            title: "Admissões e desligamentos",
            desc: "Você informa contratações e desligamentos pelo portal; nós fazemos os registros e os envios ao eSocial.",
         },
         {
            title: "Folha do mês",
            desc: "Você envia faltas, horas extras e demais variáveis; calculamos a folha, os encargos e os recibos de pagamento.",
         },
         {
            title: "Guias e obrigações",
            desc: "Enviamos as guias com antecedência e entregamos as declarações do mês.",
         },
      ],
      checklist: [
         "Admissões, desligamentos e registro dos funcionários no eSocial",
         "Folha mensal, pró-labore, férias, 13º salário e rescisões",
         "Guia do FGTS Digital, encargos e DCTFWeb com antecedência",
         "Portal para contratações e aplicativo de recibos para os funcionários",
      ],
      benefits_title: "Equipe paga certo e empresa em dia",
      benefits_text: "Com a folha conferida e as obrigações entregues no prazo, sua empresa reduz o risco de multas e de reclamações trabalhistas, mantém o FGTS e as contribuições em dia e ganha tempo para cuidar das pessoas e do negócio.",
      benefits: [
         {
            title: "Menos erros nas verbas trabalhistas",
            desc: "Salários, horas extras, férias, 13º salário e rescisões calculados com conferência, de acordo com a legislação e a convenção coletiva da categoria.",
         },
         {
            title: "Praticidade para você e para a equipe",
            desc: "Contratações e desligamentos informados pelo portal, e recibos de salário e avisos disponíveis aos funcionários em um aplicativo.",
         },
      ],
      faqs: [
         {
            question: "Tenho poucos funcionários. Preciso de departamento pessoal?",
            answer: "Sim. A partir do primeiro empregado, a empresa precisa registrar o contrato, calcular a folha, recolher o FGTS e os encargos e enviar as informações ao eSocial. E, mesmo sem funcionários, quando os sócios recebem pró-labore, esse pagamento também é informado e gera contribuição ao INSS. Cuidamos de toda essa rotina para você.",
         },
         {
            question: "O que são o eSocial, o FGTS Digital e a DCTFWeb?",
            answer: "São os sistemas do governo que recebem as informações da folha. No eSocial, a empresa informa admissões, salários, afastamentos e desligamentos; o FGTS Digital usa essas informações para gerar a guia do FGTS; e a DCTFWeb reúne as contribuições previdenciárias e gera a guia de pagamento. Fazemos os envios dentro dos prazos e avisamos você sobre os valores.",
         },
         {
            question: "Vocês cuidam das férias, do 13º salário e das rescisões?",
            answer: "Sim. Calculamos as férias e o 13º salário e emitimos os recibos, com orientação sobre as datas de pagamento. Nas rescisões, calculamos as verbas, preparamos os documentos, informamos o desligamento ao eSocial e emitimos a guia do FGTS rescisório no FGTS Digital.",
         },
         {
            question: "A nova jornada de trabalho (fim da escala 6x1) muda a minha folha?",
            answer: "Muda. Com as duas folgas semanais e a redução da jornada máxima, é preciso rever escalas e contratos, recalcular o salário-hora e as horas extras e atualizar as jornadas no eSocial. Explicamos as novas regras na página “Escala 6x1 x 4x2” (link no rodapé do site) e simulamos o impacto na folha da sua empresa.",
         },
      ],
      cta_label: "Quero a folha da minha empresa em dia",
      whatsapp_message: "Olá! Gostaria de saber mais sobre o serviço de Folha de Pagamento da Zambon.",
      seo_title: "Folha de Pagamento em Erechim-RS | Zambon Contabilidade",
      seo_description: "Departamento pessoal em Erechim-RS: admissões, folha mensal, férias, 13º salário, rescisões, eSocial, FGTS Digital e DCTFWeb. Fale com a Zambon.",
   },
   {
      id: 7,
      slug: "troca-de-contador",
      icon: "flaticon-settings",
      title: "Troca de Contador",
      desc: "Transição de contabilidade sem dor de cabeça: conferência do balanço de entrada e migração segura de todos os registros.",
      thumb: img_troca_contador,
      thumb_alt: "Contadora entrega documentos ao dono de uma loja de autopeças, no balcão da loja",
      thumb_position: "55% 30%",
      benefit_img: img_orientacao,
      benefit_position: "10% center",
      heading: "Trocar de contador é mais simples do que parece",
      lead: "Conduzimos toda a transição com o seu contador atual, sem interromper a rotina da empresa: recebemos a documentação, conferimos o balanço de entrada e migramos os registros com segurança.",
      paragraphs: [
         "Muitos empresários adiam a troca de contador por receio da burocracia ou de perder informações. Na prática, a mudança pode ser feita em qualquer época do ano, e quem conduz o processo somos nós: entramos em contato com o escritório anterior, solicitamos os documentos, livros e acessos necessários e organizamos tudo para que nenhuma obrigação fique para trás.",
         "Antes de assumir a contabilidade, fazemos a conferência do balanço de entrada: revisamos saldos, obrigações entregues, impostos pagos e eventuais pendências. Assim, você sabe exatamente em que situação a empresa está e começa a nova parceria com a casa em ordem. Os valores do serviço e da transição são apresentados com transparência antes de qualquer contratação.",
      ],
      steps: [
         {
            title: "Conversa e diagnóstico",
            desc: "Você explica a situação atual da empresa e o que espera do novo escritório; analisamos as informações iniciais.",
         },
         {
            title: "Proposta clara",
            desc: "Apresentamos o escopo do serviço e os valores, incluindo o que for necessário para a transição, antes de qualquer contratação.",
         },
         {
            title: "Aviso ao contador atual",
            desc: "Você comunica a decisão e respeita o aviso previsto no seu contrato; a partir daí, o contato técnico com o escritório anterior fica com a Zambon.",
         },
         {
            title: "Documentos e balanço de entrada",
            desc: "Recebemos livros, declarações e acessos por termo de entrega e conferimos saldos, guias pagas e obrigações entregues.",
         },
         {
            title: "Rotina assumida",
            desc: "Combinamos a competência a partir da qual guias, folha e obrigações passam a ser feitas pela Zambon, e você recebe o acesso ao Portal do Cliente.",
         },
      ],
      checklist: [
         "Contato com o contador anterior e recebimento da documentação",
         "Conferência do balanço de entrada e das obrigações entregues",
         "Migração dos registros contábeis, fiscais e da folha de pagamento",
         "Rotina da empresa mantida durante toda a transição",
      ],
      benefits_title: "Uma transição segura e sem surpresas",
      benefits_text: "Você troca de contador sem parar a operação, com clareza sobre a situação da empresa desde o primeiro mês e com um atendimento próximo, que responde quando você precisa.",
      benefits: [
         {
            title: "Sem interromper a rotina",
            desc: "Planejamos a transição para que guias, folha de pagamento e obrigações continuem em dia durante toda a mudança.",
         },
         {
            title: "Balanço de entrada conferido",
            desc: "Conferimos os saldos e as pendências herdadas, para que eventuais problemas sejam identificados e tratados logo no início.",
         },
      ],
      faqs: [
         {
            question: "Quando posso trocar de contador?",
            answer: "A qualquer momento do ano. Muitas empresas aproveitam o início do ano ou o fechamento de um mês para facilitar a transição, mas o mais importante é que ela seja bem planejada, com prazos combinados entre os dois escritórios.",
         },
         {
            question: "Preciso conversar com o meu contador atual?",
            answer: "Basta comunicar a sua decisão e respeitar o prazo de aviso previsto no seu contrato. A partir daí, a Zambon cuida do contato técnico com o escritório anterior para receber os documentos, livros e informações necessários.",
         },
         {
            question: "O contador anterior pode se recusar a entregar os documentos?",
            answer: "Os livros e documentos pertencem à empresa, que, por lei, deve conservá-los enquanto puderem ser exigidos pelo Fisco ou na Justiça. Por isso, com a sua autorização, eles são devolvidos à empresa ou repassados diretamente ao novo contador. Em geral, o processo é tranquilo e formalizado por um termo de entrega da documentação.",
         },
         {
            question: "A troca de contador tem algum custo extra?",
            answer: "Os valores dependem do porte da empresa e da situação em que a contabilidade se encontra. Apresentamos uma proposta clara antes da contratação, incluindo o que estiver previsto para a transição, sem cobranças inesperadas.",
         },
         {
            question: "O que é a conferência do balanço de entrada?",
            answer: "É a revisão dos saldos contábeis, impostos, obrigações e registros recebidos do escritório anterior. Ela mostra a real situação da empresa no momento da troca e evita que erros do passado passem despercebidos.",
         },
         {
            question: "O que eu preciso separar ou autorizar para a troca?",
            answer: "Em geral: o contrato social e as alterações, o certificado digital da empresa (ou uma Autorização de Acesso para a Zambon no e-CAC da Receita Federal, feita com conta gov.br prata ou ouro) e os acessos aos sistemas da prefeitura e do estado. Livros, declarações, guias e dados da folha nós solicitamos ao escritório anterior, com a sua autorização.",
         },
         {
            question: "O que acontece com as guias, a folha e as notas durante a transição?",
            answer: "A rotina continua. Combinamos com você e com o escritório anterior a competência a partir da qual a Zambon assume. Até lá, o contador atual conclui o que é dele; depois, as guias, a folha e as obrigações passam a sair por aqui, e você é avisado de cada etapa.",
         },
         {
            question: "E se houver erros ou pendências do contador anterior?",
            answer: "A conferência do balanço de entrada serve para isso: identificar débitos, declarações em atraso ou lançamentos inconsistentes antes de assumirmos. Perante o Fisco, a responsabilidade pelas obrigações é da empresa, por isso apresentamos o que foi encontrado e combinamos com você a melhor forma de regularizar.",
         },
         {
            question: "Quanto tempo leva a troca?",
            answer: "Depende do porte da empresa, da organização dos documentos e da agilidade do escritório anterior na entrega. Na primeira conversa, combinamos um cronograma realista e a data em que a Zambon passa a responder pela rotina.",
         },
      ],
      cta_label: "Quero trocar de contador",
      whatsapp_message: "Olá! Quero trocar de contador e gostaria de saber como a Zambon faz a transição.",
      local_page: {
         text: "Sua empresa é de Erechim ou região? Veja, passo a passo, como conduzimos a troca de contador, os documentos e acessos que vamos pedir e o que muda na folha com a nova jornada de trabalho.",
         label: "Troca de contador em Erechim",
         href: "/troca-de-contador-erechim",
      },
      // Foco geral ("como funciona"); a busca local "troca de contador em Erechim" fica com a landing page
      // /troca-de-contador-erechim (link em local_page), para as duas páginas não competirem.
      seo_title: "Troca de Contador: como funciona | Zambon Contabilidade",
      seo_description: "Como trocar de contador sem interromper a rotina: conduzimos a transição, conferimos o balanço de entrada e migramos seus registros com segurança.",
   },
   {
      id: 8,
      slug: "abertura-de-empresas",
      icon: "flaticon-creativity",
      title: "Abertura de Empresas",
      desc: "Viabilidade, registro do contrato social, CNPJ, alvarás e enquadramento tributário inicial do jeito certo.",
      thumb: img_empreendedora,
      thumb_alt: "Empreendedora sorridente segurando um tablet em sua loja de roupas",
      benefit_img: img_comercio,
      heading: "Abra sua empresa do jeito certo desde o primeiro dia",
      lead: "Da análise de viabilidade ao CNPJ ativo, cuidamos de toda a burocracia e definimos com você o tipo de empresa e o regime tributário mais adequados ao seu negócio.",
      paragraphs: [
         "Abrir uma empresa envolve muitas decisões: natureza jurídica, atividades (CNAE), endereço, capital social, sócios e regime tributário. Escolhas feitas sem orientação podem gerar impostos mais altos, impedimentos para emitir notas fiscais ou problemas com alvarás. Por isso, começamos entendendo o seu plano de negócio.",
         "Em seguida, fazemos a consulta de viabilidade, elaboramos o contrato social, registramos a empresa no órgão competente — a Junta Comercial, no caso de empresários e sociedades empresárias; o Cartório de Registro Civil das Pessoas Jurídicas, no caso de sociedades simples; e o Conselho Seccional da OAB, no caso de sociedades de advogados —, obtemos o CNPJ e as inscrições estadual e municipal e encaminhamos os alvarás e licenças exigidos para a atividade. Também orientamos profissionais liberais, como médicos, dentistas, advogados, psicólogos, fisioterapeutas, engenheiros e programadores, que desejam atuar como pessoa jurídica.",
      ],
      steps: [
         {
            title: "Conversa sobre o negócio",
            desc: "Você conta o que vai fazer, se terá sócios, onde a empresa vai funcionar e quanto espera faturar.",
         },
         {
            title: "Simulação e definições",
            desc: "Comparamos os regimes tributários com os seus números e definimos com você o tipo de empresa e as atividades (CNAE).",
         },
         {
            title: "Viabilidade e contrato",
            desc: "Fazemos a consulta de viabilidade do endereço e das atividades e preparamos o contrato social ou o ato de constituição para assinatura.",
         },
         {
            title: "Registro e CNPJ",
            desc: "Registramos a empresa no órgão competente (Junta Comercial, cartório ou OAB) e obtemos o CNPJ e as inscrições necessárias.",
         },
         {
            title: "Pronto para faturar",
            desc: "Encaminhamos alvarás e licenças da atividade, orientamos a emissão das primeiras notas fiscais e liberamos o acesso ao Portal do Cliente.",
         },
      ],
      checklist: [
         "Consulta de viabilidade e definição das atividades (CNAE)",
         "Contrato social e registro na Junta Comercial, no cartório ou na OAB",
         "Obtenção do CNPJ, das inscrições e dos alvarás e licenças exigidos",
         "Enquadramento tributário inicial e orientação para emitir notas fiscais",
      ],
      benefits_title: "Comece com a estrutura certa",
      benefits_text: "Uma empresa bem aberta evita retrabalho, paga os impostos adequados desde o início e já nasce com a contabilidade organizada para crescer.",
      benefits: [
         {
            title: "Sem burocracia para você",
            desc: "Conduzimos todas as etapas junto aos órgãos públicos e mantemos você informado sobre o andamento do processo.",
         },
         {
            title: "Regime tributário adequado",
            desc: "Simulamos os cenários antes da abertura para escolher o regime com melhor custo-benefício, dentro do prazo legal de opção.",
         },
      ],
      faqs: [
         {
            question: "Quanto tempo leva para abrir uma empresa?",
            answer: "Depende da atividade, do município e da necessidade de licenças específicas. Com a integração dos órgãos de registro pela Redesim, o CNPJ costuma sair em poucos dias, mas atividades que exigem vistorias ou licenças especiais podem levar mais tempo. Informamos uma estimativa realista logo no início.",
         },
         {
            question: "Qual é o melhor tipo de empresa para mim?",
            answer: "Depende do número de sócios, da atividade e dos seus objetivos. Para quem empreende sozinho, a sociedade limitada unipessoal (SLU), permitida pelo Código Civil desde 2019, costuma ser uma boa opção, pois a responsabilidade do sócio fica, em regra, limitada ao valor das suas quotas; com sócios, a sociedade limitada é a mais comum. Avaliamos o seu caso antes de decidir.",
         },
         {
            question: "Posso abrir a empresa no endereço da minha casa?",
            answer: "Em muitos casos, sim, desde que a atividade seja permitida no local pelas regras do município. A consulta de viabilidade, feita no início do processo, confirma essa possibilidade.",
         },
         {
            question: "Quais impostos a minha empresa vai pagar?",
            answer: "Depende do regime tributário escolhido — Simples Nacional, Lucro Presumido ou Lucro Real — e das atividades exercidas. Antes da abertura, simulamos os cenários para indicar a opção mais vantajosa, e você começa sabendo quanto deve pagar.",
         },
         {
            question: "Sou profissional liberal. Vale a pena virar PJ?",
            answer: "Depende da atividade e dos seus números. No Simples Nacional, atividades como medicina, odontologia, psicologia, fisioterapia, engenharia e desenvolvimento de software são tributadas pelo Anexo III quando a folha de salários, incluindo o pró-labore, chega a 28% ou mais da receita (o chamado Fator R), e pelo Anexo V quando fica abaixo disso; já a advocacia segue o Anexo IV. Em muitos casos, atuar como pessoa jurídica pode reduzir a carga tributária em comparação com a pessoa física, mas isso não vale para todos. Fazemos uma simulação com os seus números para mostrar se a mudança compensa.",
         },
         {
            question: "Quais documentos preciso separar para abrir a empresa?",
            answer: "Para começar: documento de identidade com CPF de cada sócio, comprovante de residência atualizado, estado civil (e o regime de bens, se for casado), o endereço completo onde a empresa vai funcionar com a inscrição imobiliária (IPTU) do imóvel, a descrição das atividades e a previsão de faturamento. Profissões regulamentadas também precisam do registro no conselho (como CRM, CRO, CRP, CREA ou OAB). A lista final depende da atividade e do município, e nós enviamos a relação completa para o seu caso.",
         },
         {
            question: "Quanto custa abrir uma empresa?",
            answer: "Há dois tipos de custo: as taxas públicas (de registro, alvarás e licenças, que variam conforme o órgão, a atividade e o município) e os honorários do escritório. Antes de iniciar, apresentamos uma proposta com o que está incluído e uma estimativa das taxas aplicáveis ao seu caso.",
         },
         {
            question: "Preciso de contador depois que a empresa estiver aberta?",
            answer: "Sim, exceto no MEI. O Código Civil exige que a empresa mantenha escrituração contábil regular, sob responsabilidade de um contador habilitado, e há impostos e declarações a cumprir todos os meses. Por isso, a abertura já é feita pensando na rotina contábil que vem depois.",
         },
         {
            question: "Vou precisar de certificado digital?",
            answer: "Em muitos casos, sim: o certificado digital da empresa é usado para assinar documentos e acessar sistemas da Receita Federal e de outros órgãos, e alguns municípios o exigem para emitir notas fiscais. Orientamos se ele é necessário no seu caso e qual tipo contratar.",
         },
      ],
      cta_label: "Quero abrir minha empresa",
      whatsapp_message: "Olá! Quero abrir minha empresa e gostaria da ajuda da Zambon.",
      seo_title: "Abertura de Empresas em Erechim-RS | Zambon Contabilidade",
      seo_description: "Abra sua empresa com segurança: viabilidade, contrato social, registro na Junta Comercial, cartório ou OAB, CNPJ, alvarás e regime tributário adequado.",
   },
   {
      id: 9,
      slug: "deixar-de-ser-mei",
      icon: "flaticon-curve",
      title: "Deixar de Ser MEI",
      sidebar_subject: "a migração de MEI para ME",
      desc: "Seu negócio cresceu? Fazemos a migração de MEI para ME com o regime tributário ideal, evitando multas e cobranças retroativas.",
      thumb: img_mei,
      thumb_alt: "Costureira sorridente trabalhando em seu ateliê",
      benefit_img: img_empreendedora,
      heading: "Sua empresa cresceu? Está na hora de deixar de ser MEI",
      lead: "Fazemos a migração de MEI para Microempresa (ME) com segurança, escolhemos com você o regime tributário mais vantajoso e evitamos que o crescimento do seu negócio vire multa ou imposto cobrado de forma retroativa.",
      paragraphs: [
         "O MEI é ótimo para começar, mas tem limites claros: um teto anual de faturamento, um número máximo de empregados (um em 2026 e até dois a partir de 2027, recebendo um salário mínimo ou o piso da categoria), a proibição de ter sócio, de participar de outra empresa ou de abrir filial e uma lista restrita de atividades permitidas. Quando o negócio ultrapassa algum desses limites, continuar como MEI deixa de ser uma opção — e, quanto mais tarde a mudança acontece, maior o risco. Se o faturamento passar do limite em mais de 20%, por exemplo, o desenquadramento é retroativo a 1º de janeiro (ou à data de abertura, no primeiro ano), e os impostos passam a ser devidos pelas regras gerais do Simples Nacional desde então, com juros e multa sobre o que ficar em atraso.",
         "Na Zambon, cuidamos de toda a transição: analisamos o faturamento e as atividades, fazemos a comunicação de desenquadramento, atualizamos o cadastro da empresa — incluindo, quando necessário, a transformação em sociedade limitada para a entrada de sócios — e definimos o regime tributário — Simples Nacional, Lucro Presumido ou Lucro Real — a partir de simulações com os seus números. Também orientamos sobre emissão de notas, folha de pagamento e as novas obrigações, para você continuar crescendo sem sustos.",
      ],
      steps: [
         {
            title: "Análise do momento",
            desc: "Verificamos o faturamento do ano, as atividades, os empregados e os planos para o negócio.",
         },
         {
            title: "Simulação do novo regime",
            desc: "Mostramos quanto a empresa tende a pagar como ME no Simples Nacional ou em outro regime, antes de qualquer mudança.",
         },
         {
            title: "Desenquadramento e cadastro",
            desc: "Fazemos a comunicação de desenquadramento dentro do prazo legal e atualizamos o cadastro da empresa, com a transformação em sociedade limitada se houver sócios.",
         },
         {
            title: "Nova rotina como ME",
            desc: "Ajustamos a emissão de notas, a folha e as obrigações mensais, e passamos a acompanhar a contabilidade da empresa.",
         },
      ],
      checklist: [
         "Análise do faturamento, das atividades e do momento ideal da migração",
         "Comunicação de desenquadramento do MEI e atualização cadastral",
         "Simulação e escolha do regime: Simples Nacional, Lucro Presumido ou Real",
         "Orientação sobre notas fiscais, funcionários e novas obrigações da ME",
      ],
      benefits_title: "Cresça sem medo de multas",
      benefits_text: "Com a migração feita no momento certo, você evita cobranças retroativas e fica livre para contratar mais funcionários, receber sócios e atuar em novas atividades, com a contabilidade preparada para a nova fase do negócio.",
      benefits: [
         {
            title: "Sem desenquadramento tardio",
            desc: "Acompanhamos o faturamento e indicamos a hora certa de migrar, evitando impostos retroativos, juros e multas.",
         },
         {
            title: "Regime tributário ideal",
            desc: "Comparamos Simples Nacional, Lucro Presumido e Lucro Real com os seus números para escolher o regime de melhor custo-benefício.",
         },
      ],
      faqs: [
         {
            question: "Já passei do limite. E agora?",
            answer: "Procure orientação o quanto antes. A comunicação de desenquadramento tem prazo (até o último dia útil do mês seguinte ao do excesso) e as consequências mudam conforme o tamanho do excesso: até 20% acima do limite, a mudança vale a partir do ano seguinte; acima disso, ela retroage a 1º de janeiro (ou à data de abertura, no primeiro ano). Analisamos o seu faturamento e indicamos o caminho certo.",
         },
         {
            question: "Ainda estou abaixo do limite, mas crescendo. Vale conversar agora?",
            answer: "Sim. Planejar com antecedência permite escolher o melhor momento para a migração, simular os impostos como ME e organizar a contabilidade antes que o limite seja atingido.",
         },
         {
            question: "Como saber se é hora de deixar de ser MEI?",
            answer: "Os principais sinais são: faturamento próximo ou acima do limite anual do MEI, necessidade de contratar mais empregados do que o MEI permite (um em 2026 e até dois a partir de 2027) ou de pagar salário acima do mínimo ou do piso da categoria, vontade de ter um sócio, de abrir uma filial ou de exercer uma atividade que não é permitida ao MEI. Se algum deles faz parte da sua realidade, é hora de conversar com a gente.",
         },
         {
            question: "Qual é o limite de faturamento do MEI?",
            answer: "Em 2026, o limite é de R$ 81 mil por ano (média de R$ 6.750 por mês). A Lei Complementar nº 238/2026 ampliou esse teto: será de R$ 110 mil no ano de 2027 e de R$ 140 mil a partir de 2028. No ano de abertura, o limite é proporcional aos meses de atividade — R$ 6.750 por mês em 2026, R$ 9.166,67 em 2027 e R$ 11.666,67 a partir de 2028. A mesma lei permite que o MEI tenha até dois empregados a partir de 1º de janeiro de 2027.",
         },
         {
            question: "O que acontece se eu ultrapassar o limite do MEI?",
            answer: "Depende de quanto o limite foi ultrapassado. Se o excesso for de até 20%, a empresa informa o faturamento na declaração anual do MEI (DASN-Simei), paga o imposto sobre o valor excedente, sem acréscimos, junto com a guia de janeiro, e passa a ser ME a partir de 1º de janeiro do ano seguinte. Se o excesso for maior que 20%, o desenquadramento é retroativo a 1º de janeiro do ano em que ocorreu (ou à data de abertura, no primeiro ano), com o recolhimento dos impostos pelas regras gerais do Simples Nacional desde então. Em ambos os casos, a comunicação de desenquadramento deve ser feita até o último dia útil do mês seguinte ao do excesso, por isso, quanto antes a situação for analisada, melhor.",
         },
         {
            question: "Vou pagar muito mais impostos como ME?",
            answer: "Os impostos mudam, porque a ME deixa de pagar o valor fixo mensal do MEI e passa a recolher conforme o faturamento. O impacto depende da atividade, da receita e do regime escolhido — muitas vezes o Simples Nacional —, e o objetivo é chegar à carga compatível com o novo porte do negócio. Fazemos a simulação antes da migração para você saber o que esperar.",
         },
         {
            question: "Preciso fechar o MEI e abrir outro CNPJ?",
            answer: "Não. Em regra, o mesmo CNPJ é mantido: a empresa deixa o regime do MEI e passa a ser uma microempresa, preservando o histórico e o relacionamento com clientes e bancos. Se houver entrada de sócios, fazemos também a transformação em sociedade limitada.",
         },
         {
            question: "Quais documentos e acessos preciso separar?",
            answer: "O CNPJ e o Certificado da Condição de MEI (CCMEI), o acesso à conta gov.br do titular, o controle do faturamento mensal e as notas emitidas no ano, além dos dados de eventuais sócios e empregados. Se houver mudança de endereço ou de atividade, também pedimos a inscrição imobiliária (IPTU) do imóvel.",
         },
         {
            question: "Quanto tempo leva a migração?",
            answer: "A comunicação de desenquadramento é feita on-line, no Portal do Simples Nacional. Já as alterações cadastrais na Junta Comercial e na prefeitura dependem da análise de cada órgão. Logo no início, apresentamos um cronograma para o seu caso.",
         },
      ],
      cta_label: "Quero deixar de ser MEI",
      whatsapp_message: "Olá! Meu negócio cresceu e quero deixar de ser MEI. Podem me ajudar?",
      seo_title: "Deixar de Ser MEI em Erechim-RS | Zambon Contabilidade",
      seo_description: "Faturamento perto do limite, sócio ou mais funcionários? Migramos seu MEI para ME com o regime tributário ideal, evitando multas e retroativos.",
   },
];

export const getServiceBySlug = (slug: string) =>
   service_data.find((item) => item.slug === slug);

export default service_data;
