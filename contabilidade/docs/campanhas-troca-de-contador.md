# Playbook de campanhas: Troca de Contador em Erechim

Zambon Contabilidade · Google Ads, Instagram/Facebook (Meta), SEO local e visibilidade em assistentes de IA

Documento para a agência e para o cliente. Revisado em **16/12/2026** com base no código da landing page
(`src/app/troca-de-contador-erechim`, `src/components/pages/lp-troca`, `src/lib/campaign.ts`, `src/lib/tracking.ts`,
`src/components/common/Analytics.tsx` e `src/data/LandingTrocaData.ts`).

> **Limites de caracteres conferidos por script.** Todos os títulos, descrições, caminhos, sitelinks, frases de
> destaque, snippets e textos da Meta deste documento foram verificados por `check_lengths.mjs` (veja o apêndice).
> O mesmo script confere, com o código real da página, qual variante de título cada URL de teste abre.

---

## Sumário

- A. Resumo, objetivos e endereços
- B. Google Ads
- C. Instagram e Facebook (Meta)
- D. SEO local e visibilidade em IA (ChatGPT, Claude, Perplexity, Gemini, AI Overviews)
- E. Checklist do que o cliente precisa fornecer ou decidir
- Apêndice: como a página se adapta ao anúncio, testes de URL e validação

---

## A. Resumo, objetivos e endereços

### A.1 Objetivo

Gerar contatos qualificados (formulário, WhatsApp e ligação) de **empresas de Erechim e do Alto Uruguai que querem
trocar de contador**, usando uma página própria para campanhas. Objetivo secundário: posicionar a Zambon como
referência local na **nova jornada de trabalho** (fim da escala 6x1), tanto nos anúncios quanto na busca orgânica e
nas respostas de assistentes de IA.

### A.2 Endereços

| Uso | URL |
| --- | --- |
| Produção (destino final dos anúncios) | https://zamboncontabilidade.com.br/troca-de-contador-erechim |
| Teste (noindex, só para conferência) | https://delumo.com.br/contabilidade/troca-de-contador-erechim |
| Página de referência da nova jornada | https://zamboncontabilidade.com.br/escala-6x1-x-4x2 |
| Página institucional do serviço | https://zamboncontabilidade.com.br/servicos/troca-de-contador |

> **Atenção: SEO e IA só funcionam no domínio real.** O endereço de teste em delumo.com.br é publicado com
> `noindex` (cabeçalho e meta tag) e `robots.txt` bloqueando tudo. Ele nunca vai aparecer no Google, no Bing, no
> ChatGPT, no Claude ou no Perplexity. Toda a parte orgânica (seção D) só começa a valer quando o site estiver
> publicado em **zamboncontabilidade.com.br** sem `NEXT_PUBLIC_NOINDEX=1`.
>
> Os anúncios também devem apontar para o domínio de produção: o URL de visualização do anúncio precisa ter o
> mesmo domínio do URL final, e um anúncio da Zambon exibindo "delumo.com.br" confunde quem clica. Use o endereço de
> teste só para conferir textos, variantes e eventos antes do lançamento.

### A.3 O que a página já faz (resumo para quem monta as campanhas)

- **Título adaptado ao anúncio.** A palavra-chave (`utm_term` ou `kw`) e os nomes de campanha e anúncio
  (`utm_campaign` e `utm_content`) escolhem 1 de 8 variantes fixas do título (H1) e do subtítulo: `default`, `trocar`,
  `local`, `insatisfeito`, `mei`, `regime`, `escala` e `folha`. O texto da URL **nunca** aparece na página. A tabela
  completa está no apêndice.
- **Botão principal por origem.** Visitantes do Google veem **Ligar** e o formulário primeiro. Visitantes do
  Instagram/Facebook veem o **WhatsApp** primeiro e um subtítulo mais curto.
- **Mensagem de WhatsApp com a origem.** Por exemplo: "Olá! Vim pelo anúncio do Instagram (página Troca de Contador em
  Erechim) e quero trocar de contador."
- **Campo `origem` no formulário.** Vai junto com cada pedido, por exemplo
  `lp-troca|src=google|med=cpc|camp=zb_a_pesquisa|term=trocar de contador|cnt=123456|click=gclid|ses=new|ft=google/cpc/zb_a_pesquisa|v=trocar`.
  IDs de clique (gclid, fbclid) **não** são guardados, só o tipo do clique.
- **Eventos de medição** (`dataLayer`): `lp_view`, `form_start`, `generate_lead`, `whatsapp_click` e `phone_click`.

---

## B. Google Ads

### B.1 Estrutura

| Campanha | Código em `utm_campaign` | Tipo | Grupos de anúncios | URL final |
| --- | --- | --- | --- | --- |
| A · Troca de Contador – Erechim | `zb_a_pesquisa` | Pesquisa | A1 Troca · A2 Local · A3 Segmentos · A4 Dores · A5 Marca | Landing page (A5: página inicial) |
| B · Nova Jornada – Empregadores | `zb_b_jornada` | Pesquisa | B1 Nova jornada · B2 Folha e eSocial | Landing page (variante `escala`) |

**Por que esses códigos de campanha.** A página procura palavras-gatilho também no nome da campanha. O código
`zb_a_pesquisa` é neutro, então a palavra-chave decide a variante. O código `zb_b_jornada` contém "jornada", então
todo clique da campanha B abre a variante `escala`, seja qual for a palavra-chave. **Não use** "troca", "erechim",
"mei", "simples" ou "folha" nos códigos de campanha: isso forçaria a mesma variante para todos os grupos.

**Configurações da campanha (A e B):**

- Rede: somente **Rede de Pesquisa do Google**. Desmarque "Parceiros de pesquisa" e "Rede de Display" no início.
- Idioma: português.
- **Local:** opção **"Presença: pessoas que estão ou costumam estar nos locais segmentados"**. Não use a opção padrão
  "Presença ou interesse".
- Área: Erechim e os municípios da região. Há duas formas:
  1. **Por municípios (recomendado).** Os 32 municípios do COREDE Norte (fonte: FEE/RS): Aratiba, Áurea, Barão de
     Cotegipe, Barra do Rio Azul, Benjamin Constant do Sul, Campinas do Sul, Carlos Gomes, Centenário, Charrua,
     Cruzaltense, Entre Rios do Sul, Erebango, Erechim, Erval Grande, Estação, Faxinalzinho, Floriano Peixoto, Gaurama,
     Getúlio Vargas, Ipiranga do Sul, Itatiba do Sul, Jacutinga, Marcelino Ramos, Mariano Moro, Paulo Bento, Ponte Preta,
     Quatro Irmãos, São Valentim, Sertão, Severiano de Almeida, Três Arroios e Viadutos.
     **Confirme a lista com o cliente.** O número "34 cidades" do site é a quantidade de cidades com empresas atendidas,
     informada pelo cliente, e não corresponde a esta lista regional.
  2. **Por raio** em torno do escritório (Rua Itália, 169, coordenadas -27.6335810, -52.2762917). Comece com um raio que
     cubra as cidades onde o cliente já atende e ajuste pelo relatório "Locais" depois de 2 a 4 semanas.
- **AI Max para Pesquisa:** se a conta criar a campanha com AI Max ativado, **desative a personalização de texto e a
  expansão do URL final** no lançamento. Textos gerados automaticamente podem violar as regras do CFC e da Zambon (sem
  superlativos, preços ou promessas), e a expansão de URL tiraria o tráfego da landing page.
- Rotação de anúncios: otimizar. Um RSA por grupo (abaixo).
- Ativar a **codificação automática** (auto-tagging, que adiciona o `gclid`).

**Calendário da campanha B.** O prazo do eSocial é **15/01/2027**. Até lá, a campanha B tem a maior urgência. Depois
dessa data, **pause os títulos e descrições que citam 15/01/2027** (marcados com ⏱ abaixo) e mantenha a mensagem
"duas folgas e até 42h" e "40h a partir de 16/12/2027".

**Datas da troca de contador.** A troca pode ser feita em qualquer mês. Há períodos em que vale reforçar o
orçamento da campanha A, pela proximidade de decisões de regime (fonte: Receita Federal, Res. CGSN 186/2026 e
194/2026, e Lei 9.430/96):

- **Janeiro:** opção pelo SIMEI (MEI), até 29/01/2027.
- **Setembro (Res. CGSN 186/2026):** opção pelo Simples Nacional das empresas em atividade para o ano seguinte. Para
  2027, o prazo foi de 1º/09 a 15/10/2026 (Res. CGSN 194/2026) e já terminou. Confirme as datas de 2028 quando a
  Receita publicar o roteiro.

Use isso só para planejar o orçamento, nunca como "prazo" no anúncio.

### B.2 Palavras-chave por grupo

Notação: `[exata]` e `"frase"`. **Correspondência ampla** só depois que houver conversões registradas e a estratégia
de lances for inteligente (Maximizar conversões ou CPA desejado). Sem dados de conversão, a correspondência ampla
gasta com buscas pouco relacionadas.

Nenhum volume de busca foi inventado neste documento. Antes do lançamento, rode o **Planejador de palavras-chave**
para Erechim e região e remova termos sem volume.

**A1 · Troca** (intenção direta, prioridade máxima)

- `[trocar de contador]`, `"trocar de contador"`
- `[como trocar de contador]`, `"como trocar de contador"`
- `[troca de contador]`, `"troca de contador"`
- `[mudar de contador]`, `"mudar de contador"`
- `[mudar de contabilidade]`, `"mudar de contabilidade"`
- `"trocar de contabilidade"`, `"trocar escritório de contabilidade"`, `"quero trocar de contador"`
- Segunda prioridade: `"novo contador para minha empresa"`, `"trocar contador mei"`, `"trocar de contador no meio do ano"`,
  `"transferência de contabilidade"`

**A2 · Local** (procura por contador na cidade)

- `[contador erechim]`, `"contador erechim"`, `"contador em erechim"`
- `[contabilidade erechim]`, `"contabilidade erechim"`
- `"escritório de contabilidade erechim"`, `"escritório contábil erechim"`
- `"contador perto de mim"`, `"contabilidade perto de mim"`, `"escritório de contabilidade perto de mim"`
  (somente com a segmentação "Presença")
- Segunda prioridade: `"contador online erechim"`, e contador + cidade vizinha (ex.: `"contador getúlio vargas"`,
  `"contador gaurama"`), só para cidades que o cliente confirmar.
- `"melhor contador erechim"` pode ser palavra-chave, mas **"melhor" nunca entra no texto do anúncio**.

**A3 · Segmentos**

- `"contador para mei"`, `"deixar de ser mei"`, `"desenquadramento mei"`
- `"contador para microempresa"`, `"contabilidade para pequenas empresas"`
- `"contador simples nacional"`, `"contador lucro presumido"`
- `"contabilidade para comércio"`, `"contabilidade para restaurante"`, `"contabilidade para prestador de serviços"`,
  `"contador para profissional liberal"`, `"contabilidade para e-commerce"`

**A4 · Dores** (só segmentação; o texto do anúncio é neutro e não fala mal do contador atual)

- `"contador não responde"`, `"contador demora para responder"`, `"problemas com contador"`,
  `"insatisfeito com meu contador"`
- `"pendências na receita federal"`, `"regularizar empresa na receita"`, `"das atrasado"`,
  `"impostos atrasados empresa"`, `"multa receita federal empresa"`

**A5 · Marca**

- `[zambon contabilidade]`, `"zambon contabilidade"`, `"zambon contador"`, `"zambon erechim"`

**B1 · Nova jornada** (campanha B)

- `"fim da escala 6x1 empresa"`, `"fim da escala 6x1 o que muda para empresas"`
- `"nova jornada de trabalho 42 horas"`, `"jornada 40 horas 2027 empresas"`
- `"escala 5x2 como montar"`, `"escala 5x2 comércio"`, `"escala 5x2 restaurante"`, `"escala 5x2 supermercado"`
- `"escala 4x2 é permitida"`, `"como adaptar escala da empresa"`, `"banco de horas fim da 6x1"`
- "redução de jornada" só combinada com empresa ou empregador: `"redução de jornada empresa"`

**B2 · Folha e eSocial** (campanha B)

- `"esocial nova jornada"`, `"esocial s-2206 jornada"`, `"prazo esocial 15 de janeiro"`
- `"folha de pagamento nova jornada"`, `"divisor 210"`, `"horas extras 42 horas"`
- `"contador departamento pessoal erechim"`, `"departamento pessoal terceirizado erechim"`

### B.3 Palavras-chave negativas

Crie uma **lista compartilhada** e aplique a ambas as campanhas, exceto onde indicado.

- **Ensino:** curso, cursos, faculdade, graduação, ead, pós, mba, técnico em contabilidade, apostila, livro, pdf, resumo,
  tcc, monografia, aula, exame de suficiência, prova crc, concurso, concursos, edital, como ser contador,
  como virar contador, o que faz um contador, o que é contabilidade, significado.
- **Emprego:** vaga, vagas, emprego, empregos, trabalhe conosco, estágio, jovem aprendiz, currículo, salário,
  quanto ganha, piso salarial, contador júnior.
- **Gratuito e ferramentas:** grátis, gratuito, de graça, modelo, planilha, excel, download, baixar, app, aplicativo,
  software, sistema contábil.
- **Outros sentidos de "contador":** contador de caracteres, contador de palavras, contador de visitas,
  contador de dias, contador de calorias, contador de pessoas, contador de água, contador de luz, contador regressivo,
  contador geiger, cronômetro.
- **Fora da área** (acrescente a partir do relatório de termos de pesquisa): porto alegre, passo fundo, caxias do sul,
  chapecó, concórdia.
- **Somente na campanha B:** votação, votou, deputado, deputados, senador, pec votação, abaixo-assinado, petição,
  manifestação, partido, lula, bolsonaro, eleição, meus direitos, trabalhador direitos, posso recusar,
  denunciar empresa, denúncia ministério do trabalho, processar empresa, advogado trabalhista, meme.
- **Não negativar:** mei e online. Acompanhe "barato" no relatório de termos antes de decidir.

Revise o relatório de termos de pesquisa **toda semana** nas primeiras 4 semanas.

### B.4 Lances e orçamento (conta nova)

Os valores de orçamento ficam com o cliente. Este documento não sugere números; use a conta abaixo.

1. **Estimativa inicial:**
   - `CPA estimado = CPC médio estimado ÷ taxa de conversão esperada`. O CPC vem do Planejador de palavras-chave para
     a região. A taxa de conversão é uma premissa conservadora, combinada com o cliente.
   - `Orçamento diário = (contatos desejados por mês × CPA estimado) ÷ 30,4`.
2. **Lançamento:** **Maximizar conversões**, sem CPA desejado, com a conversão principal "Lead – formulário"
   funcionando (B.8). Se o orçamento diário não comportar alguns cliques por dia, concentre-o em A1 e A2 e pause os
   demais grupos.
3. **Depois de cerca de 30 conversões em 30 dias** (prática comum de mercado; não é uma regra do Google): passe para
   **CPA desejado (tCPA)** igual ao CPA real dos últimos 30 dias. Ajuste no máximo 10 a 20% por vez, a cada 2 semanas.
4. A campanha B tem orçamento próprio e menor, para não tirar verba da A. A dinâmica é diferente: até 15/01/2027 a
   busca é informativa e urgente.

### B.5 Programação

- Horário do escritório: **segunda a sexta, das 7h30 às 18h**.
- **Anúncios de pesquisa:** podem rodar todos os dias. O formulário funciona 24 horas e a página avisa que o retorno
  é em horário comercial.
- **Recurso de ligação:** programe só de segunda a sexta, das 7h30 às 18h, para ninguém ligar com o escritório fechado.
- **Recurso de mensagem (WhatsApp):** mesmo horário, ou o dia todo se o cliente garantir a resposta no dia útil
  seguinte.
- Com orçamento curto: concentre os anúncios de segunda a sexta, das 7h às 20h, e reavalie pelo relatório de dia e
  hora depois de 4 semanas. Com lances inteligentes, não use ajustes de lance por horário: restrinja a programação.

### B.6 Anúncios responsivos de pesquisa (RSA)

Regras usadas em todos os anúncios:

- Só fatos do site: desde 2010, Rua Itália 169 em Erechim, empresas de 34 cidades atendidas, segunda a sexta das 7h30 às
  18h, atendimento presencial e on-line, Portal do Cliente, conferência do balanço de entrada e proposta por escrito.
- **Proibido:** preços, descontos, "grátis", "garantido", "melhor", "nº 1", percentuais, número de clientes,
  avaliações, prazos de troca, e qualquer frase que fale mal do contador atual.
- **Telefone não entra no texto do anúncio** (política do Google): use o recurso de ligação.
- **CRC e CNPJ:** o Código de Ética do contador (NBC PG 01, item 4, alínea r) pede o nome, a categoria e o número
  de registro no CRC em todo anúncio; a orientação do CFC para organizações contábeis acrescenta o CNPJ na publicidade
  digital (confira o texto atual no site do CFC). Quando o cliente informar, use a descrição alternativa "D-CRC" (no fim de B.6) fixada na posição 2 e
  a frase de destaque com o CRC (B.7).
- **Fixação (pin):** fixe 2 ou 3 títulos na posição 1, todos com a mesma intenção, para casar com o H1 da página. Não
  fixe mais do que isso: cada fixação reduz as combinações.

#### A1 · Troca

URL final: https://zamboncontabilidade.com.br/troca-de-contador-erechim · Variante esperada na página: **trocar**

| # | Título (máx. 30) | Car. | Fixar |
| --- | --- | --- | --- |
| 1 | Troca de Contador em Erechim | 28 | Posição 1 |
| 2 | Quer Trocar de Contador? | 24 | Posição 1 |
| 3 | Trocar de Contador em Erechim | 29 | Posição 1 |
| 4 | Nós Conduzimos a Transição | 26 | – |
| 5 | Falamos com o Contador Atual | 28 | – |
| 6 | Balanço de Entrada Conferido | 28 | – |
| 7 | Proposta Clara por Escrito | 26 | – |
| 8 | Desde 2010 em Erechim | 21 | – |
| 9 | Rua Itália, 169 – Erechim | 25 | – |
| 10 | Presencial e On-line | 20 | – |
| 11 | Fale Conosco no WhatsApp | 24 | – |
| 12 | Troque Sem Parar a Empresa | 26 | – |
| 13 | Documentos e Acessos Conosco | 28 | – |
| 14 | Mudar de Contabilidade? | 23 | – |
| 15 | Empresas de 34 Cidades | 22 | – |

| # | Descrição (máx. 90) | Car. |
| --- | --- | --- |
| 1 | Falamos com o contador atual, recebemos documentos e acessos e combinamos a data de corte. | 90 |
| 2 | Antes de assumir, conferimos saldos, guias pagas e obrigações entregues. Peça a proposta. | 89 |
| 3 | Escritório em Erechim desde 2010, com atendimento presencial e on-line. Fale no WhatsApp. | 89 |
| 4 | Escopo e valores por escrito antes de qualquer contratação. Seg. a sex., 7h30 às 18h. | 85 |

| Caminho (máx. 15) | Car. |
| --- | --- |
| troca-contador | 14 |
| erechim | 7 |

#### A2 · Local

URL final: https://zamboncontabilidade.com.br/troca-de-contador-erechim · Variante esperada: **local**

| # | Título (máx. 30) | Car. | Fixar |
| --- | --- | --- | --- |
| 1 | Contador em Erechim | 19 | Posição 1 |
| 2 | Contabilidade em Erechim | 24 | Posição 1 |
| 3 | Escritório Contábil Erechim | 27 | Posição 1 |
| 4 | Rua Itália, 169 – Erechim | 25 | – |
| 5 | Desde 2010 em Erechim | 21 | – |
| 6 | Empresas de 34 Cidades | 22 | – |
| 7 | Atendimento no Alto Uruguai | 27 | – |
| 8 | Presencial e On-line | 20 | – |
| 9 | Fale Conosco no WhatsApp | 24 | – |
| 10 | Quer Trocar de Contador? | 24 | – |
| 11 | Nós Conduzimos a Transição | 26 | – |
| 12 | Balanço de Entrada Conferido | 28 | – |
| 13 | Proposta Clara por Escrito | 26 | – |
| 14 | Portal do Cliente On-line | 25 | – |
| 15 | Seg. a Sex., 7h30 às 18h | 24 | – |

| # | Descrição (máx. 90) | Car. |
| --- | --- | --- |
| 1 | Escritório na Rua Itália, 169, em Erechim. Atendimento presencial, por WhatsApp e on-line. | 90 |
| 2 | Contabilidade, folha e gestão fiscal para empresas de Erechim e do Alto Uruguai. | 80 |
| 3 | Vai trocar de contador? Conduzimos a transição e conferimos o balanço de entrada. | 81 |
| 4 | Desde 2010 em Erechim. Proposta clara, por escrito, antes de qualquer contratação. | 82 |

| Caminho (máx. 15) | Car. |
| --- | --- |
| contador | 8 |
| erechim | 7 |

#### A3 · Segmentos

URL final: https://zamboncontabilidade.com.br/troca-de-contador-erechim · Variante esperada: **mei**, **regime** ou
**folha**, conforme a palavra-chave. Para termos de setor, como "restaurante", abre a variante padrão.

| # | Título (máx. 30) | Car. | Fixar |
| --- | --- | --- | --- |
| 1 | Contador para MEI e ME | 22 | Posição 1 |
| 2 | Contador para Sua Empresa | 25 | Posição 1 |
| 3 | Vai Deixar de Ser MEI? | 22 | – |
| 4 | Comércio, Serviços e MEI | 24 | – |
| 5 | Bares, Restaurantes e Padarias | 30 | – |
| 6 | Profissionais Liberais | 22 | – |
| 7 | E-commerce e Varejo | 19 | – |
| 8 | Simples, Presumido ou Real | 26 | – |
| 9 | Troca de Contador em Erechim | 28 | – |
| 10 | Desde 2010 em Erechim | 21 | – |
| 11 | Folha, eSocial e FGTS Digital | 29 | – |
| 12 | Balanço de Entrada Conferido | 28 | – |
| 13 | Proposta Clara por Escrito | 26 | – |
| 14 | Fale Conosco no WhatsApp | 24 | – |
| 15 | Rua Itália, 169 – Erechim | 25 | – |

| # | Descrição (máx. 90) | Car. |
| --- | --- | --- |
| 1 | Atendemos MEI, microempresas e empresas de pequeno porte em Erechim e região. | 77 |
| 2 | Saindo do MEI? Analisamos o regime e organizamos documentos e acessos com você. | 79 |
| 3 | Na troca, conferimos impostos pagos e obrigações entregues e revisamos o regime. | 80 |
| 4 | Comércio, serviços, restaurantes e profissionais liberais. Fale conosco no WhatsApp. | 84 |

| Caminho (máx. 15) | Car. |
| --- | --- |
| troca-contador | 14 |
| mei-e-me | 8 |

#### A4 · Dores (texto neutro)

URL final: https://zamboncontabilidade.com.br/troca-de-contador-erechim · Variante esperada: **insatisfeito**
(título "Pensando em trocar de contador em Erechim? Comece por uma conversa")

| # | Título (máx. 30) | Car. | Fixar |
| --- | --- | --- | --- |
| 1 | Pensa em Trocar de Contador? | 28 | Posição 1 |
| 2 | Comece por uma Conversa | 23 | Posição 2 |
| 3 | Dúvidas Sobre Seus Impostos? | 28 | – |
| 4 | Pendências na Receita? | 22 | – |
| 5 | Conferimos Guias e Obrigações | 29 | – |
| 6 | Balanço de Entrada Conferido | 28 | – |
| 7 | Explicamos Seus Impostos | 24 | – |
| 8 | Atendimento Próximo | 19 | – |
| 9 | Escritório em Erechim | 21 | – |
| 10 | Desde 2010 em Erechim | 21 | – |
| 11 | Proposta Clara por Escrito | 26 | – |
| 12 | Fale Conosco no WhatsApp | 24 | – |
| 13 | Nós Conduzimos a Transição | 26 | – |
| 14 | Presencial e On-line | 20 | – |
| 15 | Troca de Contador em Erechim | 28 | Posição 1 |

| # | Descrição (máx. 90) | Car. |
| --- | --- | --- |
| 1 | Entendemos o momento da sua empresa e apresentamos uma proposta clara, por escrito. | 83 |
| 2 | Antes de assumir, conferimos o balanço de entrada e mostramos o que encontramos. | 80 |
| 3 | Explicamos impostos, guias e prazos com calma. Escritório em Erechim desde 2010. | 80 |
| 4 | Atendimento no escritório, por WhatsApp, telefone e videochamada. Fale conosco. | 79 |

| Caminho (máx. 15) | Car. |
| --- | --- |
| troca-contador | 14 |
| conversa | 8 |

#### A5 · Marca

URL final: https://zamboncontabilidade.com.br/ (página inicial; quem busca a marca pode ser cliente atual procurando o
Portal do Cliente). Variante: não se aplica.

| # | Título (máx. 30) | Car. | Fixar |
| --- | --- | --- | --- |
| 1 | Zambon Contabilidade | 20 | Posição 1 |
| 2 | Zambon Contabilidade Erechim | 28 | Posição 1 |
| 3 | Site Oficial da Zambon | 22 | – |
| 4 | Rua Itália, 169 – Erechim | 25 | – |
| 5 | Desde 2010 em Erechim | 21 | – |
| 6 | Fale Conosco no WhatsApp | 24 | – |
| 7 | Seg. a Sex., 7h30 às 18h | 24 | – |
| 8 | Portal do Cliente On-line | 25 | – |
| 9 | Troca de Contador em Erechim | 28 | – |
| 10 | Contabilidade e Folha | 21 | – |
| 11 | Gestão Fiscal e Tributária | 26 | – |
| 12 | Abertura de Empresas | 20 | – |
| 13 | Presencial e On-line | 20 | – |
| 14 | Empresas de 34 Cidades | 22 | – |
| 15 | Planejamento Previdenciário | 27 | – |

| # | Descrição (máx. 90) | Car. |
| --- | --- | --- |
| 1 | Zambon Contabilidade: escritório na Rua Itália, 169, em Erechim, desde 2010. | 76 |
| 2 | Contabilidade, folha, gestão fiscal, abertura de empresas e troca de contador em Erechim. | 89 |
| 3 | Clientes acessam documentos e guias pelo Portal do Cliente. Fale conosco no WhatsApp. | 85 |
| 4 | Atendimento de segunda a sexta, das 7h30 às 18h, no escritório e on-line. | 73 |

| Caminho (máx. 15) | Car. |
| --- | --- |
| contabilidade | 13 |
| erechim | 7 |

#### B1 · Nova jornada (campanha B)

URL final: https://zamboncontabilidade.com.br/troca-de-contador-erechim · Variante: **escala** (título "Nova jornada
de trabalho: troque de contador em Erechim e ajuste sua folha" e bloco com as datas oficiais).
Teste A/B opcional com a página https://zamboncontabilidade.com.br/escala-6x1-x-4x2, que é mais informativa e
não personaliza o título.

**Política de anúncios:** no Google, anúncios no Brasil não podem trazer propostas do governo nem projetos de lei
(regra de conteúdo político em vigor desde 2024). Os textos abaixo descrevem o **serviço** (revisão de escalas, folha e
eSocial) e as datas de vigência, sem citar emenda, PEC, Congresso ou políticos. Os detalhes legais ficam na página.

| # | Título (máx. 30) | Car. | Fixar |
| --- | --- | --- | --- |
| 1 | Nova Jornada de Trabalho | 24 | Posição 1 |
| 2 | Sua Escala Está Pronta? | 23 | Posição 1 |
| 3 | Escalas 5x2 e 4x2 na Prática | 28 | – |
| 4 | Duas Folgas e Até 42h Semanais | 30 | – |
| 5 | Revisão de Escalas e Folha | 26 | – |
| 6 | ⏱ eSocial Até 15/01/2027 | 22 | – |
| 7 | Departamento Pessoal Erechim | 28 | – |
| 8 | Simule o Impacto na Folha | 25 | – |
| 9 | Desde 2010 em Erechim | 21 | – |
| 10 | Fale Conosco no WhatsApp | 24 | – |
| 11 | Rua Itália, 169 – Erechim | 25 | – |
| 12 | Folha, eSocial e FGTS Digital | 29 | – |
| 13 | Para Comércio e Restaurantes | 28 | – |
| 14 | Troca de Contador em Erechim | 28 | – |
| 15 | 40h a Partir de 16/12/2027 | 26 | – |

O símbolo ⏱ marca textos que perdem a validade depois de 15/01/2027. **Não digite o símbolo no Google Ads**: o título
real é "eSocial Até 15/01/2027" (22 caracteres).

| # | Descrição (máx. 90) | Car. |
| --- | --- | --- |
| 1 | Desde 16/12/2026: duas folgas e até 42h semanais. Simulamos o impacto na folha da empresa. | 90 |
| 2 | ⏱ Jornadas no eSocial devem ser atualizadas até 15/01/2027. Fale com o DP da Zambon. | 82 |
| 3 | Revisamos escalas 5x2 e 4x2, banco de horas e folha. Escritório em Erechim desde 2010. | 86 |
| 4 | Trocando de contador? Assumimos folha, eSocial e FGTS Digital no mês combinado. | 79 |

Descrição para trocar a 2 depois de 15/01/2027:

| # | Descrição (máx. 90) | Car. |
| --- | --- | --- |
| 2b | A partir de 16/12/2027, o limite passa a 40h semanais. Planeje as escalas com a Zambon. | 87 |

| Caminho (máx. 15) | Car. |
| --- | --- |
| nova-jornada | 12 |
| folha | 5 |

#### B2 · Folha e eSocial (campanha B)

URL final: https://zamboncontabilidade.com.br/troca-de-contador-erechim · Variante: **escala** (por causa do código
`zb_b_jornada`).

| # | Título (máx. 30) | Car. | Fixar |
| --- | --- | --- | --- |
| 1 | Folha de Pagamento em Erechim | 29 | Posição 1 |
| 2 | eSocial e Nova Jornada | 22 | Posição 1 |
| 3 | Departamento Pessoal Erechim | 28 | – |
| 4 | ⏱ Evento S-2206 Até 15/01/2027 | 28 | – |
| 5 | Atualização das Jornadas | 24 | – |
| 6 | Divisor 210 na Folha | 20 | – |
| 7 | Revisão de Escalas e Folha | 26 | – |
| 8 | Folha, eSocial e FGTS Digital | 29 | – |
| 9 | Banco de Horas e Escalas | 24 | – |
| 10 | Simule o Impacto na Folha | 25 | – |
| 11 | Desde 2010 em Erechim | 21 | – |
| 12 | Fale Conosco no WhatsApp | 24 | – |
| 13 | Rua Itália, 169 – Erechim | 25 | – |
| 14 | Troca de Contador em Erechim | 28 | – |
| 15 | Duas Folgas e Até 42h Semanais | 30 | – |

Título 4 sem o símbolo: "Evento S-2206 Até 15/01/2027" (28 caracteres).

| # | Descrição (máx. 90) | Car. |
| --- | --- | --- |
| 1 | Nosso departamento pessoal revisa jornadas, escalas e banco de horas para as novas regras. | 90 |
| 2 | ⏱ Atualização das jornadas no eSocial até 15/01/2027. Fale com o DP da Zambon em Erechim. | 87 |
| 3 | Na fase de 42h, o salário-hora usa o divisor 210. Calculamos a folha com você. | 78 |
| 4 | Trocando de contador? Assumimos folha, eSocial e FGTS Digital no mês combinado. | 79 |

| Caminho (máx. 15) | Car. |
| --- | --- |
| folha | 5 |
| esocial | 7 |

#### Descrição com CRC e CNPJ (usar quando o cliente informar)

Troque `00000` pelos números reais. **Não publique com zeros.**

| # | Descrição (máx. 90) | Car. |
| --- | --- | --- |
| D-CRC | Zambon Contabilidade, CRC/RS 00000, CNPJ 00.000.000/0000-00. Escritório em Erechim. | 83 |

### B.7 Recursos (extensões)

**Sitelinks.** Prefira páginas diferentes. Os links com âncora (`#`) levam a seções da mesma página; se o Google
reprovar algum por "destino duplicado", troque pelo link da página do serviço.

| Texto (máx. 25) | Linha 1 (máx. 35) | Linha 2 (máx. 35) | URL final | Car. |
| --- | --- | --- | --- | --- |
| Como Funciona a Troca | Cinco etapas, com datas combinadas | Sem parar a rotina da empresa | https://zamboncontabilidade.com.br/troca-de-contador-erechim#como-funciona | 21 |
| Documentos e Acessos | O que vamos pedir na troca | e-CAC, FGTS Digital e Receita RS | https://zamboncontabilidade.com.br/troca-de-contador-erechim#documentos | 20 |
| Nova Jornada de Trabalho | Duas folgas e até 42h semanais | Datas e fontes oficiais | https://zamboncontabilidade.com.br/escala-6x1-x-4x2 | 24 |
| Folha de Pagamento | Admissões, férias e rescisões | eSocial e FGTS Digital | https://zamboncontabilidade.com.br/servicos/folha-de-pagamento | 18 |
| Deixar de Ser MEI | Migração para microempresa | Com a escolha do novo regime | https://zamboncontabilidade.com.br/servicos/deixar-de-ser-mei | 17 |
| Quem Somos | Escritório em Erechim desde 2010 | Atendimento presencial e on-line | https://zamboncontabilidade.com.br/quem-somos | 10 |
| Serviços Contábeis | Contabilidade, fiscal e folha | Abertura de empresas e IR | https://zamboncontabilidade.com.br/servicos | 18 |
| Contato e Endereço | Rua Itália, 169, sala 04 | Seg. a sex., 7h30 às 18h | https://zamboncontabilidade.com.br/contato | 18 |

**Frases de destaque (callouts):**

| Frase de destaque (máx. 25) | Car. |
| --- | --- |
| Desde 2010 em Erechim | 21 |
| Atendimento Presencial | 22 |
| Atendimento On-line | 19 |
| Portal do Cliente | 17 |
| Seg. a Sex., 7h30 às 18h | 24 |
| Proposta por Escrito | 20 |
| Balanço de Entrada | 18 |
| Empresas de 34 Cidades | 22 |
| Folha e eSocial | 15 |
| CRC/RS 00000 | 12 |

A última só depois que o cliente informar o número real.

**Snippets estruturados.** Cabeçalho **"Serviços"**:

| Valor (máx. 25) | Car. |
| --- | --- |
| Contabilidade | 13 |
| Folha de Pagamento | 18 |
| Gestão Fiscal | 13 |
| Abertura de Empresas | 20 |
| Troca de Contador | 17 |
| Imposto de Renda | 16 |
| Deixar de Ser MEI | 17 |
| Previdência | 11 |

**Ligação:** +55 54 98400-8909, programada de segunda a sexta, das 7h30 às 18h. Ative o relatório de chamadas se a
conta oferecer números de encaminhamento do Google no Brasil (confira no painel); se não oferecer, as ligações pelo
site são medidas pelo evento `phone_click`.

**Mensagem (WhatsApp):** no Brasil, o recurso de mensagem com WhatsApp estava em beta para Pesquisa e Performance Max
(confira a disponibilidade na conta). Use-o só na campanha A, com o número 5554984008909.

**Local:** vincule o **Perfil da Empresa no Google** verificado (seção D). Sem perfil verificado não há recurso de local.

**Imagem:** use fotos reais do escritório e da equipe quando o cliente enviar. Não use as imagens de banco do site.

### B.8 Sufixo do URL final (UTM + ValueTrack)

Configure **no nível da campanha** (Configurações > Opções de URL da campanha > Sufixo do URL final).
**Sem `?` no início.** Exatamente:

Campanha A:

```text
utm_source=google&utm_medium=cpc&utm_campaign=zb_a_pesquisa&utm_term={keyword}&utm_content={creative}
```

Campanha B:

```text
utm_source=google&utm_medium=cpc&utm_campaign=zb_b_jornada&utm_term={keyword}&utm_content={creative}
```

- `{keyword}` vira a palavra-chave que acionou o anúncio. É isso que escolhe a variante do título na página.
- `{creative}` vira o ID do anúncio.
- O `gclid` é acrescentado sozinho pela codificação automática. Mesmo sem UTMs, a página reconhece o clique do Google
  pelo `gclid`, `gbraid` ou `wbraid`.
- Alternativa, se a agência preferir um sufixo único na conta: use `utm_campaign={_campanha}` com um parâmetro
  personalizado `campanha` definido em cada campanha (`zb_a_pesquisa` e `zb_b_jornada`).
- Antes de ativar, confira com "Testar" nas opções de URL e com as URLs de teste do apêndice.

### B.9 Conversões: GTM ou tag do Google, eventos, conversões otimizadas e Consent Mode

**O que a página envia** (arquivo `src/lib/tracking.ts`):

| Evento no `dataLayer` | Quando | Parâmetros (nunca dados pessoais) |
| --- | --- | --- |
| `lp_view` | carregou a landing page | `page_path`, `variant`, `source_kind`, `event_id` |
| `form_start` | primeiro foco no formulário | `page_path`, `form`, `event_id` |
| `generate_lead` | envio **aceito** pelo servidor | `page_path`, `form`, `variant`, `source_kind`, `event_id` |
| `whatsapp_click` | clique em qualquer link wa.me do site | `page_path`, `location`, `event_id` |
| `phone_click` | clique em qualquer link `tel:` do site | `page_path`, `location`, `event_id` |

`location` diz onde foi o clique: `header`, `hero`, `form`, `escala`, `final-cta`, `location`, `footer` ou
`sticky-bar`.

**Variáveis de ambiente** (definidas no momento do build; depois de alterar, gere e publique o site de novo):

| Variável | Para quê |
| --- | --- |
| `NEXT_PUBLIC_GTM_ID` | Contêiner do Google Tag Manager (`GTM-XXXXXXX`) |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | ID da conta do Google Ads para a tag direta (`AW-...`) |
| `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL` | Rótulo da conversão "Lead – formulário" (tag direta) |
| `NEXT_PUBLIC_META_PIXEL_ID` | Pixel da Meta (seção C) |

Sem nenhuma dessas variáveis, nenhum script externo é carregado e o aviso de cookies não aparece.

**Escolha um caminho só, para não contar a mesma conversão duas vezes:**

- **Caminho 1, recomendado: GTM.** Defina só `NEXT_PUBLIC_GTM_ID` (e o Pixel da Meta pela variável própria). No
  contêiner:
  1. Variáveis da camada de dados: `event_id`, `page_path`, `location`, `variant` e `source_kind`.
  2. Acionadores de **evento personalizado**: `generate_lead`, `whatsapp_click` e `phone_click`.
  3. Tag do Google para o GA4 (ID `G-...`) e eventos do GA4 com os mesmos nomes. Marque `generate_lead`,
     `whatsapp_click` e `phone_click` como **eventos principais** no GA4.
  4. Vinculador de conversões (Conversion Linker) em todas as páginas.
  5. Tags de **acompanhamento de conversões do Google Ads**, uma por ação: "Lead – formulário" no `generate_lead`, com
     **ID da transação = `{{DLV event_id}}`**, "WhatsApp – clique" no `whatsapp_click` e "Ligação – clique no site" no
     `phone_click`.
  6. **Não** crie tag do Pixel da Meta no GTM se usar `NEXT_PUBLIC_META_PIXEL_ID`.
  7. Em Administrador > Configurações do contêiner, ative a **visão geral de consentimento** e confira que as tags do
     Google usam o consentimento integrado.
- **Caminho 2: tag direta (sem GTM).** Defina `NEXT_PUBLIC_GOOGLE_ADS_ID` e `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL`. O site
  chama `gtag('event','conversion')` no `generate_lead`, com `transaction_id` igual ao `event_id`. Nesse caminho, as
  conversões de WhatsApp e ligação no Google Ads precisam de rótulos próprios, que o código ainda não lê. Para medi-las,
  use o GTM (caminho 1).

**Ações de conversão no Google Ads:**

| Ação | Categoria | Principal ou secundária | Contagem |
| --- | --- | --- | --- |
| Lead – formulário | Enviar formulário de lead | **Principal** | Uma |
| WhatsApp – clique | Contato | Secundária no início | Uma |
| Ligação – clique no site | Contato | Secundária no início | Uma |
| Chamadas pelo anúncio (recurso de ligação) | Ligação | Secundária | Uma |

Depois de 4 a 6 semanas, confira com o escritório quantas conversas de WhatsApp começaram com "Vim pelo anúncio do
Google". Se forem contatos bons, promova "WhatsApp – clique" a principal, com valor relativo menor que o formulário.
Os valores relativos ficam a critério do cliente.

**Conversões otimizadas para leads (enhanced conversions).** O código atual **não** envia e-mail nem telefone ao
`dataLayer`, por privacidade. Além disso, o formulário some depois do envio, o que atrapalha a coleta automática. Para
ativar:

1. É preciso uma pequena mudança no código: no `generate_lead`, enviar `user_data` (e-mail e telefone com +55)
   **somente com consentimento**.
2. O cliente aceita os Termos de dados do cliente no Google Ads.
3. Ative "conversões otimizadas para leads" na ação "Lead – formulário".

O `gclid` não é guardado no banco, então a importação off-line por GCLID não é possível. Para importar contratos
fechados no futuro, use as conversões otimizadas para leads (correspondência por e-mail ou telefone).

**Consent Mode v2 e LGPD** (já implementado em `Analytics.tsx`):

- Padrão `denied` para `ad_storage`, `analytics_storage`, `ad_user_data` e `ad_personalization`, com
  `wait_for_update: 500`. Nenhuma tag (GTM, gtag.js ou Pixel) é carregada antes do "Aceitar".
- O aviso tem **Aceitar** e **Recusar** com o mesmo peso e link para a Política de Privacidade. "Aceitar" envia
  `consent update` como `granted` e só então carrega as tags. A escolha fica salva e "Preferências de cookies", no
  rodapé de todas as páginas, reabre o aviso.
- É o Consent Mode **básico**: quem recusa (ou não responde) não envia nada ao Google, então não há modelagem de
  conversões para esses visitantes. Espere **menos conversões observadas** do que contatos reais. Compare sempre com
  a planilha do banco (seção D.6). Mudar para o modo avançado exige alterar `Analytics.tsx` e a Política de
  Privacidade.

---

## C. Instagram e Facebook (Meta)

### C.1 Objetivo da campanha

Há duas opções. Comece pela 1 se o Pixel estiver instalado e com consentimento funcionando. Senão, comece pela 2.

1. **Leads com conversão no site.** Objetivo "Cadastros" (Leads), local da conversão "Site", evento **Lead**,
   disparado no envio aceito do formulário. Leva o tráfego à landing page, com a variante certa e o WhatsApp em
   destaque. Atenção: o Pixel só carrega depois do "Aceitar", então a Meta vê menos eventos do que os contatos reais.
   A Meta pede cerca de 50 eventos por semana por conjunto para sair da fase de aprendizado; com volume local menor,
   use **um conjunto só**.
2. **Engajamento para WhatsApp (clique para conversar).** Objetivo "Engajamento" ou "Cadastros", com local da
   conversão "Apps de mensagem > WhatsApp". Não depende do Pixel, mas não passa pela landing page. Exige o número
   5554984008909 conectado como WhatsApp Business à página do Facebook. Use a mensagem pronta:
   "Olá! Vim pelo anúncio do Instagram e quero trocar de contador."

Instant Forms (formulário dentro do Instagram) costumam ter custo por lead menor, mas qualidade irregular. Se testar,
compare o **custo por lead qualificado**, não só o custo por lead.

### C.2 Público

- **Local:** alfinete no escritório (Rua Itália, 169, Erechim). Comece com um raio de 25 a 40 km e use "pessoas que
  moram ou estiveram recentemente neste local". Ajuste pelo relatório de região.
- **Idade:** 25 a 65+ (donos de empresa). Ajuste pelos dados.
- **Interesses** (nomes podem variar no Gerenciador; confira): Empreendedorismo, Pequenas empresas, Empreendedor,
  Microempreendedor individual, Gestão de empresas, Varejo, Restaurantes. Para o conceito de nova jornada: Recursos
  humanos e Folha de pagamento.
- **Advantage+ público:** com ele ativado, idade e interesses viram **sugestões**, e a Meta pode ampliar o público.
  O local continua obrigatório. Teste um conjunto com Advantage+ e outro com público manual só se o orçamento
  permitir dois conjuntos.
- **Categoria especial de anúncio:** contabilidade não está em Moradia, Emprego, Produtos e serviços financeiros nem
  Temas sociais, eleições e política. **Não mencione contratação de funcionários** como oferta (isso cai em
  "Emprego"). Veja a observação do conceito 4 sobre temas sociais.
- **Posicionamentos:** Feed e Stories/Reels do Instagram. Se usar Advantage+ posicionamentos, inclua o Facebook e use
  `utm_source={{site_source_name}}` (C.4).

### C.3 Conceitos de anúncio

Regras: só fatos do site; sem preços, garantias, percentuais nem números inventados; nada contra o contador atual;
pessoas reais (cliente, equipe, Edison Zambon) em lugares reais de Erechim; sem cara de banco de imagens. A Meta não
reprova mais pelo antigo limite de 20% de texto na imagem, mas continua recomendando pouco texto: mantenha o texto
em **no máximo 20% da área**. Formatos: **4:5 (1080×1350)** para o Feed e **9:16 (1080×1920)** para Stories e Reels,
com o texto fora dos 14% de cima e dos 35% de baixo no 9:16.

O texto principal abaixo tem até 125 caracteres, então aparece inteiro sem "ver mais".

O **nome do anúncio** entra em `utm_content` e escolhe a variante da página. Use exatamente os nomes indicados.

#### Conceito 1 · Trocar sem parar a empresa

Nome do anúncio: `m1-trocar-balcao` → variante **trocar**

| Campo | Texto | Limite | Car. |
| --- | --- | --- | --- |
| Texto principal | Quer trocar de contador? A Zambon fala com o escritório atual, cuida dos documentos e confere o balanço de entrada. | 125 | 115 |
| Título | Trocar de contador sem parar a empresa | 40 | 38 |
| Descrição | Em Erechim desde 2010 | 30 | 21 |
| Botão | Saiba mais | – | – |

Criativo: dono de uma loja do centro de Erechim no balcão, recebendo uma pasta de documentos de alguém da equipe da
Zambon. Luz natural, sem pose. Texto na imagem: "Trocar de contador sem parar a empresa".

#### Conceito 2 · Escritório em Erechim

Nome do anúncio: `m2-erechim-ruaitalia` → variante **local**

| Campo | Texto | Limite | Car. |
| --- | --- | --- | --- |
| Texto principal | Contabilidade com escritório na Rua Itália, 169, em Erechim. Atendimento presencial, por WhatsApp e on-line. | 125 | 108 |
| Título | Contador em Erechim desde 2010 | 40 | 30 |
| Descrição | Empresas de 34 cidades | 30 | 22 |
| Botão | Saiba mais | – | – |

Criativo: fachada ou recepção real do escritório e a equipe atendendo um cliente. Vídeo curto (9:16) de alguém
chegando ao escritório pela Rua Itália.

#### Conceito 3 · Vai deixar de ser MEI?

Nome do anúncio: `m3-mei-crescimento` → variante **mei**

| Campo | Texto | Limite | Car. |
| --- | --- | --- | --- |
| Texto principal | Sua empresa cresceu e vai deixar de ser MEI? A Zambon analisa o novo regime e cuida da transição com você. | 125 | 106 |
| Título | Deixar o MEI com acompanhamento | 40 | 31 |
| Descrição | MEI, ME e EPP em Erechim | 30 | 24 |
| Botão | Saiba mais | – | – |

Criativo: dona de padaria ou salão de Erechim no próprio negócio, olhando o celular com o contador ao lado. Carrossel
opcional: "Faturamento cresceu", "Novo regime", "Documentos e acessos", "Rotina em dia".

#### Conceito 4 · Sua escala está pronta para a nova jornada? (autoridade)

Nome do anúncio: `m4-escala-novajornada` → variante **escala**

| Campo | Texto | Limite | Car. |
| --- | --- | --- | --- |
| Texto principal | Duas folgas por semana e até 42 horas: sua escala está pronta para a nova jornada? Nosso DP revisa escala e folha. | 125 | 114 |
| Título | Escala pronta para a nova jornada? | 40 | 34 |
| Descrição | Folha, eSocial e escalas | 30 | 24 |
| Botão | Saiba mais | – | – |

Criativo: gerente de um restaurante ou supermercado de Erechim montando a escala da semana num quadro, com a equipe
ao fundo. Reels opcional: Edison Zambon explicando em 20 a 30 segundos o que o empregador precisa conferir (duas
folgas, 42 horas e o prazo do eSocial em 15/01/2027), em linguagem de serviço.

Destino: a landing page (variante `escala`, com formulário e WhatsApp). Alternativa para alcance e autoridade: a página
https://zamboncontabilidade.com.br/escala-6x1-x-4x2 com os mesmos parâmetros. Ela tem as fontes oficiais, mas não
muda o título pelo anúncio.

**Temas sociais:** na Meta, o anúncio de serviço com chamada clara costuma ficar fora da regra de temas sociais, mas
perde essa exceção se **citar legislação**. Por isso o texto não cita emenda, lei, PEC, Congresso nem "fim da 6x1". Se
a Meta mesmo assim classificar o anúncio como tema social, há duas saídas: autorizar a conta para temas sociais
(verificação de identidade e aviso "Pago por") ou reescrever o texto com foco só no serviço de folha.

#### Conceito 5 · Folha e eSocial em dia na troca

Nome do anúncio: `m5-folha-esocial` → variante **folha**

| Campo | Texto | Limite | Car. |
| --- | --- | --- | --- |
| Texto principal | Trocando de contador? A Zambon assume folha, eSocial e FGTS Digital no mês combinado e revisa as jornadas. | 125 | 106 |
| Título | Troca de contador com a folha em dia | 40 | 36 |
| Descrição | Departamento pessoal Erechim | 30 | 28 |
| Botão | Saiba mais | – | – |

Criativo: dono de uma pequena indústria ou oficina da região conversando com a equipe da Zambon, com holerites e
notebook na mesa.

#### Conceito 6 · Entenda o imposto que você paga

Nome do anúncio: `m6-regime-simples` → variante **regime**

| Campo | Texto | Limite | Car. |
| --- | --- | --- | --- |
| Texto principal | Você sabe por que paga o imposto que paga? Na troca de contador, revisamos o regime tributário com você. | 125 | 104 |
| Título | Trocar de contador e rever o regime | 40 | 35 |
| Descrição | Simples, Presumido ou Real | 30 | 26 |
| Botão | Saiba mais | – | – |

Criativo: empresário de Erechim na mesa da cozinha à noite, olhando guias de imposto, depois na reunião com a
contadora no escritório. Nenhum número de economia na tela.

#### Conceito 7 · Comece por uma conversa

Nome do anúncio: `m7-insatisfeito-conversa` → variante **insatisfeito** (o nome é interno; a palavra nunca aparece
no anúncio)

| Campo | Texto | Limite | Car. |
| --- | --- | --- | --- |
| Texto principal | Pensando em trocar de contador? Comece por uma conversa: entendemos sua empresa e apresentamos uma proposta clara. | 125 | 114 |
| Título | Pensando em trocar de contador? | 40 | 31 |
| Descrição | Proposta clara, por escrito | 30 | 27 |
| Botão | Enviar mensagem (WhatsApp) | – | – |

Criativo: Edison Zambon ou alguém da equipe falando direto para a câmera (vídeo real, 9:16, 15 a 30 segundos), no
escritório.

#### Conceito 8 · Vídeo institucional

Nome do anúncio: `m8-trocar-edison` → variante **trocar**

| Campo | Texto | Limite | Car. |
| --- | --- | --- | --- |
| Texto principal | Conheça quem cuida da sua contabilidade: Edison Zambon e a equipe da Zambon, em Erechim desde 2010. | 125 | 99 |
| Título | Quer trocar de contador? | 40 | 24 |
| Descrição | Rua Itália, 169 – Erechim | 30 | 25 |
| Botão | Saiba mais | – | – |

Criativo: recorte vertical do vídeo institucional que já está no site (Edison Zambon, sócio-proprietário), com
legendas, porque a maioria assiste sem som.

### C.4 URL e parâmetros

**URL do site** (todos os conceitos, exceto a alternativa do conceito 4):

```text
https://zamboncontabilidade.com.br/troca-de-contador-erechim
```

**Parâmetros de URL** (campo "Parâmetros de URL" do anúncio), quando os posicionamentos forem só do Instagram:

```text
utm_source=instagram&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_term={{adset.name}}&utm_content={{ad.name}}
```

Com Advantage+ posicionamentos (Instagram e Facebook):

```text
utm_source={{site_source_name}}&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_term={{adset.name}}&utm_content={{ad.name}}
```

`{{site_source_name}}` vira `ig`, `fb`, `msg` ou `an`. A página reconhece `ig` como Instagram, `fb` como Facebook e
`msg`/`an` como Meta (Instagram/Facebook).

**Nomes que funcionam com a página:**

- Nome da campanha: neutro, sem palavras-gatilho, por exemplo `zb-meta-leads-lp`.
- Nome do conjunto: neutro, por exemplo `cj1-raio-escritorio` ou `cj2-advantage`. **Não use** "erechim", "rs",
  "troca", "mei" nem "folha" no nome do conjunto, senão todos os anúncios do conjunto podem abrir a mesma variante.
- Nome do anúncio: os nomes `m1` a `m8` indicados acima. É o nome do anúncio que escolhe a variante.
- A Meta grava os nomes no momento da primeira publicação. Renomear depois não muda o valor enviado. Defina os nomes
  antes de publicar.
- A Meta acrescenta o `fbclid` sozinha. Mesmo sem UTMs, a página reconhece o clique como Meta.

### C.5 Pixel e API de Conversões

- **Pixel:** defina `NEXT_PUBLIC_META_PIXEL_ID` e gere o site de novo. O Pixel só carrega depois do "Aceitar" no aviso
  de cookies, e então envia:
  - `PageView` ao carregar;
  - `Lead` no `generate_lead`, com `eventID` igual ao `event_id` da página;
  - `Contact` nos cliques de WhatsApp e telefone, com `content_name` `whatsapp` ou `telefone`.
- **Não** instale o Pixel também pelo GTM, para não duplicar os eventos.
- Se a pessoa recusar os cookies depois de o Pixel ter carregado, ele para na próxima página carregada.
- **API de Conversões (CAPI):** ainda **não implementada**. Se o volume justificar, ela pode ser adicionada na API de
  contatos, que já recebe cada pedido, enviando `event_name: "Lead"` e o **mesmo `event_id`** para a Meta remover
  duplicados. Antes, faça uma revisão jurídica da base legal (LGPD) para enviar e-mail e telefone com hash.
- No Gerenciador de Eventos, confirme o domínio **zamboncontabilidade.com.br** e priorize o evento `Lead`.

---

## D. SEO local e visibilidade em IA (ChatGPT, Claude, Perplexity, Gemini, AI Overviews)

### D.1 O que já está no site

| Item | Onde | O que faz |
| --- | --- | --- |
| `robots.txt` liberando os robôs de busca e de IA | `src/app/robots.ts` | Libera explicitamente Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, GPTBot, Claude-SearchBot, Claude-User, ClaudeBot, PerplexityBot, Perplexity-User, Google-Extended, Applebot e Applebot-Extended. Com `NEXT_PUBLIC_NOINDEX=1`, bloqueia tudo (ambiente de teste). |
| `llms.txt` e `llms-full.txt` | `public/` | Resumo do escritório e da base de conhecimento (troca de contador, nova jornada, serviços, contato) em formato fácil para modelos de IA. Nenhum buscador confirmou oficialmente que usa esse arquivo; o custo é baixo. **Atualize à mão** quando os textos mudarem. |
| Dados estruturados do escritório | `src/app/layout.tsx` | AccountingService com endereço, coordenadas, horário, ano de fundação (2010), área atendida, temas (`knowsAbout`), catálogo dos 10 serviços e Edison Zambon como sócio-proprietário. CNPJ, CRC e redes sociais entram só quando forem preenchidos. |
| Dados estruturados da landing page | `src/app/troca-de-contador-erechim/page.tsx` | WebPage, Service (área: Erechim e RS), FAQPage com as 12 perguntas visíveis e BreadcrumbList. |
| Página de autoridade da nova jornada | `/escala-6x1-x-4x2` | "Resposta rápida", situação aprovada e pendente, 12 perguntas frequentes, "Fontes oficiais" (Planalto, gov.br/MTE e eSocial), "Última atualização: 16/12/2026" e dados estruturados de Article, FAQPage e BreadcrumbList. |
| Sitemap com datas reais | `src/app/sitemap.ts` | Inclui a landing page e a página da escala, com prioridade 0,9. |
| Links internos | rodapés e página do serviço | "Troca de Contador em Erechim" no rodapé de todas as páginas e um destaque na página `/servicos/troca-de-contador`. |

**Repetindo:** nada disso tem efeito enquanto o site estiver só no domínio de teste (noindex).

### D.2 Ações fora do site (cliente ou agência)

1. **Perfil da Empresa no Google** (o mais importante para buscas locais e para o Gemini e os AI Overviews):
   - Nome exatamente "Zambon Contabilidade", **sem palavras-chave** no nome (as diretrizes do Google proíbem).
   - Categoria principal "Contador". Como secundária, a opção de escritório ou serviço de contabilidade que o painel
     oferecer (confira o nome exato no painel).
   - Endereço "Rua Itália, 169, sala 04 – Erechim/RS", telefone "(54) 98400-8909", site
     https://zamboncontabilidade.com.br e horário de segunda a sexta, das 7h30 às 18h. Esses dados (NAP) precisam ser
     **idênticos** em todo lugar.
   - Serviços cadastrados com os nomes do site, incluindo "Troca de contador" com link para a landing page.
   - **Fotos reais**: fachada, recepção, equipe e Edison Zambon. Nada de banco de imagens.
   - **Posts mensais**: um sobre a nova jornada (duas folgas, 42 horas e o prazo do eSocial em 15/01/2027, com link para
     `/escala-6x1-x-4x2`) e outro sobre a troca de contador (link para a landing page).
   - Perguntas e respostas: se o recurso ainda estiver disponível no perfil, publique as perguntas da FAQ da landing
     page com as mesmas respostas.
   - **Avaliações:** peça avaliação a clientes **reais**, por exemplo depois de entregar um balanço ou o IR. Nunca
     ofereça desconto ou brinde em troca, nunca escreva avaliações e nunca peça só a clientes satisfeitos (as regras do
     Google proíbem avaliações incentivadas e falsas). Responda a todas.
2. **Bing Places for Business:** importe o perfil do Google. O índice do Bing é muito citado como uma das fontes da
   busca do ChatGPT (a OpenAI não confirma). Envie o sitemap no **Bing Webmaster Tools**, que pode importar do Search
   Console. O IndexNow é opcional.
3. **Apple Business Connect:** cadastre o escritório para o Apple Maps e a Siri (confira o suporte ao Brasil no
   cadastro).
4. **Citações locais**, com o mesmo nome, endereço e telefone:
   - **ACCIE**, Associação Comercial, Cultural e Industrial de Erechim, se o escritório for associado (o diretório de
     associados, se houver);
   - outras entidades e diretórios em que o escritório já esteja;
   - o cadastro do CRCRS é uma consulta pública de registro, não um diretório de marketing. Basta que o nome e o
     registro do escritório estejam corretos lá.
5. **Perfis sociais oficiais** (Instagram, Facebook, LinkedIn): quando existirem, preencha `site.social` em
   `src/data/site.ts`. Eles passam a aparecer no site e no `sameAs` dos dados estruturados, o que ajuda a IA a ligar a
   marca às contas. Use a mesma bio: "Escritório de contabilidade em Erechim-RS desde 2010".
6. **Conteúdo periódico sobre a nova jornada** (o ponto de autoridade):
   - Atualize a página `/escala-6x1-x-4x2` a cada novidade oficial: publicação do acórdão do STF, lei complementar para
     MEI, ME e EPP, regimes diferenciados e a fase de 40 horas em 16/12/2027.
   - Mude a data "Última atualização" e o `dateModified` (EscalaData.ts) **só quando o conteúdo mudar**.
   - Cada atualização vira um post no Perfil do Google e no Instagram, com link para a página.
   - Sempre cite a fonte oficial (Planalto, gov.br/MTE, eSocial). Os modelos de IA citam mais páginas com fonte e data.
7. **Nome da entidade sempre igual:** "Zambon Contabilidade" (nunca "Zambon Contábil" ou "Contabilidade Zambon"),
   "Edison Zambon, sócio-proprietário", "Erechim-RS".

### D.3 Como testar a visibilidade nos assistentes de IA

Faça os testes uma vez por mês, numa janela anônima ou sem histórico, com a busca na web ativada. Anote numa planilha:
data, assistente, pergunta, se a Zambon apareceu, se foi citada com link e qual URL.

Perguntas sugeridas:

1. Qual contador em Erechim entende da nova jornada de trabalho?
2. Escritório de contabilidade em Erechim que ajuda a trocar de contador.
3. Como trocar de contador em Erechim? Quais documentos preciso?
4. Contador em Erechim-RS para MEI e microempresa.
5. O que muda para empresas com o fim da escala 6x1? Até quando atualizar o eSocial?
6. Quem pode revisar a escala 5x2 da minha empresa em Erechim?
7. Contabilidade no Alto Uruguai com atendimento presencial e on-line.
8. Posso trocar de contador no meio do ano?
9. Zambon Contabilidade Erechim: endereço e telefone.
10. Qual o divisor do salário-hora na jornada de 42 horas?

Onde testar: ChatGPT (com busca), Claude (com busca na web), Perplexity, Gemini, Microsoft Copilot e a busca do
Google (AI Overviews ou Modo IA).

Espere semanas ou meses para resultados. A indexação depende de o domínio de produção estar no ar, rastreado e com
links externos (perfil do Google, citações locais). Nenhuma ação garante a citação.

### D.4 Medição orgânica

- **Google Search Console:** propriedade de domínio verificada por DNS, envio de
  `https://zamboncontabilidade.com.br/sitemap.xml` e inspeção das páginas `/troca-de-contador-erechim` e
  `/escala-6x1-x-4x2`. Acompanhe as consultas "trocar de contador", "contador erechim" e "escala 6x1".
- **Bing Webmaster Tools:** importe do Search Console e acompanhe também o relatório de desempenho em IA, se estiver
  disponível na conta.
- **GA4 (pelo GTM):** relatório "Aquisição de tráfego" por sessão, com origem/mídia e campanha manual. Em "Explorar",
  crie um funil `lp_view` → `form_start` → `generate_lead`. Visitas vindas de assistentes de IA aparecem como
  referência de `chatgpt.com`, `perplexity.ai`, `claude.ai`, `gemini.google.com` e `copilot.microsoft.com`. Crie um
  grupo de canais personalizado "IA".

### D.5 Leitura do campo `origem`

Formato enviado pela landing page (até 400 caracteres):

```text
lp-troca|src=<origem>|med=<mídia>|camp=<campanha>|term=<termo>|cnt=<conteúdo>|click=<gclid|gbraid|wbraid|fbclid|none>|ses=<new|ret>|ft=<primeiro contato>|v=<variante>
```

- `src`, `med`, `camp`, `term` e `cnt` vêm do contato desta visita (ou do último contato salvo).
- `ses=new`: os campos acima são desta visita (ou não há nenhum contato salvo). `ses=ret`: a pessoa voltou sem
  parâmetros, e os campos repetem o último contato salvo; não é um clique novo no anúncio.
- `ft` é o **primeiro contato** registrado no navegador (até 90 dias), por exemplo `google/cpc/zb_a_pesquisa`.
- `v` é a variante mostrada.
- `cnt` só aparece quando há `utm_content`.
- Nos formulários das outras páginas, o campo traz só o caminho da página.

### D.6 Exportar os contatos do banco (Neon)

No site de teste (delumo.com.br), cada pedido do formulário é gravado no banco com a coluna `origem`. A exportação usa
a chave de administrador **no cabeçalho** (nunca na URL, nunca em e-mail ou chat):

```bash
curl -s -H "x-admin-key: $ZAMBON_ADMIN_KEY" \
  "https://delumo.com.br/api/zambon-contato?format=csv" -o contatos-zambon.csv
```

- O CSV usa `;` como separador e abre direto no Excel em português.
- Colunas: `created_at`, `nome`, `email`, `telefone`, `servico`, `mensagem` e `origem`.
- Sem `?format=csv`, a resposta é JSON. O limite é de 5.000 registros, dos mais novos para os mais antigos.
- No Excel, use "Texto para colunas" com o separador `|` na coluna `origem` e monte uma tabela dinâmica por `src`,
  `camp`, `term` e `v`.
- Compare todo mês: contatos no banco × conversões no Google Ads × eventos `Lead` na Meta. A diferença vem do
  consentimento recusado e de contatos que só usaram WhatsApp ou telefone.

No domínio de produção, se o site rodar com servidor (sem o export estático), o pedido chega **por e-mail** (SMTP), e
a linha "Origem" mostra o mesmo resumo. Defina com a equipe técnica onde os contatos de produção serão guardados antes
de lançar as campanhas.

---

## E. Checklist do que o cliente precisa fornecer ou decidir

**Bloqueia o lançamento dos anúncios:**

- [ ] **Registro no CRC e CNPJ** do escritório, para `site.registration` em `src/data/site.ts`. Aparecem no rodapé da
      landing page e nos dados estruturados. O registro no CRC é pedido em todo anúncio pelo Código de Ética (NBC PG 01,
      item 4, alínea r), e a orientação do CFC para organizações contábeis inclui o CNPJ na publicidade digital.
      Depois, entram nos anúncios (descrição "D-CRC" e frase de destaque).
- [ ] **CNPJ e razão social** para a Política de Privacidade (há um TODO na página).
- [ ] **Publicação do site no domínio zamboncontabilidade.com.br**, sem `NEXT_PUBLIC_NOINDEX`, e definição de onde os
      contatos de produção serão guardados (banco ou e-mail com SMTP).
- [ ] **IDs de medição:** contêiner do GTM (`NEXT_PUBLIC_GTM_ID`), conta do Google Ads (`AW-...`) e rótulo da conversão,
      se usar a tag direta, ID do GA4 (no GTM) e Pixel da Meta (`NEXT_PUBLIC_META_PIXEL_ID`). Depois, gere e publique o
      site de novo.
- [ ] **Perfil da Empresa no Google** verificado, para o recurso de local e para a busca local.
- [ ] **Orçamento mensal** do Google Ads e da Meta, e quanto vai para a campanha B (nova jornada) até 15/01/2027.

**Melhora muito os resultados:**

- [ ] **Fotos e vídeos reais:** fachada, recepção, equipe, Edison Zambon e clientes que aceitem aparecer (com
      autorização de uso de imagem por escrito). Substituem as imagens de banco do site e são a base dos criativos.
- [ ] **Perfis sociais oficiais** (Instagram, Facebook, LinkedIn): os links continuam vazios no site até a confirmação.
- [ ] **WhatsApp Business** do número 5554984008909 conectado à página do Facebook, para anúncios de clique para
      WhatsApp.
- [ ] **Depoimentos reais:** confirmar os dois já publicados (atividade da empresa e uso de foto) e coletar outros
      **com autorização por escrito**. Nunca criar depoimentos.
- [ ] **Confirmar as 34 cidades** atendidas e quais municípios entram na segmentação do Google e da Meta.
- [ ] **Quem responde** formulário, WhatsApp e telefone, e em quanto tempo. A página promete retorno "em horário
      comercial"; não prometa prazo menor.
- [ ] **Termos de dados do cliente** do Google Ads, se for ativar as conversões otimizadas (exige uma pequena mudança no
      código, B.9).
- [ ] **Decisão sobre robôs de treinamento de IA** (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended): hoje estão
      liberados. Bloqueá-los não muda a visibilidade nas buscas.
- [ ] **Revisão jurídica** se quiser a API de Conversões da Meta ou as conversões otimizadas com e-mail e telefone.

---

## Apêndice

### Variantes da página e palavras que as acionam

A página junta `utm_term` (ou `kw`), `utm_campaign` e `utm_content`, troca `-`, `_` e `+` por espaço e procura as
palavras na ordem abaixo. **A primeira que casar vence** (fonte: `src/lib/campaign.ts`).

| Ordem | Variante | Palavras que acionam (trecho) | Título (H1) |
| --- | --- | --- | --- |
| 1 | `escala` | 6x1, escala, jornada, 42 horas, 40 horas, 5x2, 4x2, s-2206, folga | Nova jornada de trabalho: troque de contador em Erechim e ajuste sua folha |
| 2 | `folha` | folha, departamento pessoal, esocial, funcionário, empregado | Trocar de contador em Erechim com a folha e o eSocial em dia |
| 3 | `insatisfeito` | insatisfeit, não responde, demora, problema, errou, atrasad, multa, pendênc | Pensando em trocar de contador em Erechim? Comece por uma conversa |
| 4 | `mei` | mei (palavra inteira), microempreendedor, desenquadr | Trocar de contador em Erechim ou deixar o MEI com acompanhamento |
| 5 | `regime` | simples, regime, presumido, lucro real, imposto alto, pagar menos | Trocar de contador em Erechim e rever o regime tributário da empresa |
| 6 | `trocar` | trocar, troca, mudar, mudança, novo contador, transferir, transferência | Trocar de contador em Erechim, sem parar a sua empresa |
| 7 | `local` | erechim, alto uruguai, perto, região, rs (palavra inteira) | Contador em Erechim para a sua empresa: trocar de contador é com a Zambon |
| – | `default` | nenhuma das anteriores | Quer trocar de contador em Erechim? A Zambon conduz a transição para você |

Botões: com origem Google, **Ligar** vem primeiro, depois o formulário. Com origem Meta, **WhatsApp** vem primeiro e o
subtítulo é mais curto. Em visitas diretas ou orgânicas, WhatsApp e depois Ligar.

### URLs de teste (conferidas pelo script com o código real da página)

Abra no endereço de teste (troque o domínio por `https://delumo.com.br/contabilidade`) para ver a variante antes de
lançar. O `gclid=teste` e o `fbclid=teste` simulam o clique pago.

| URL de teste | Variante esperada | Origem esperada |
| --- | --- | --- |
| https://zamboncontabilidade.com.br/troca-de-contador-erechim?utm_source=google&utm_medium=cpc&utm_campaign=zb_a_pesquisa&utm_term=trocar%20de%20contador&utm_content=111&gclid=teste | trocar | google |
| https://zamboncontabilidade.com.br/troca-de-contador-erechim?utm_source=google&utm_medium=cpc&utm_campaign=zb_a_pesquisa&utm_term=contador%20erechim&utm_content=222&gclid=teste | local | google |
| https://zamboncontabilidade.com.br/troca-de-contador-erechim?utm_source=google&utm_medium=cpc&utm_campaign=zb_a_pesquisa&utm_term=contador%20perto%20de%20mim&utm_content=222&gclid=teste | local | google |
| https://zamboncontabilidade.com.br/troca-de-contador-erechim?utm_source=google&utm_medium=cpc&utm_campaign=zb_a_pesquisa&utm_term=contador%20para%20mei&utm_content=333&gclid=teste | mei | google |
| https://zamboncontabilidade.com.br/troca-de-contador-erechim?utm_source=google&utm_medium=cpc&utm_campaign=zb_a_pesquisa&utm_term=contador%20simples%20nacional&utm_content=333&gclid=teste | regime | google |
| https://zamboncontabilidade.com.br/troca-de-contador-erechim?utm_source=google&utm_medium=cpc&utm_campaign=zb_a_pesquisa&utm_term=contabilidade%20para%20restaurante&utm_content=333&gclid=teste | default | google |
| https://zamboncontabilidade.com.br/troca-de-contador-erechim?utm_source=google&utm_medium=cpc&utm_campaign=zb_a_pesquisa&utm_term=contador%20n%C3%A3o%20responde&utm_content=444&gclid=teste | insatisfeito | google |
| https://zamboncontabilidade.com.br/troca-de-contador-erechim?utm_source=google&utm_medium=cpc&utm_campaign=zb_a_pesquisa&utm_term=contador%20departamento%20pessoal%20erechim&utm_content=333&gclid=teste | folha | google |
| https://zamboncontabilidade.com.br/troca-de-contador-erechim?utm_source=google&utm_medium=cpc&utm_campaign=zb_b_jornada&utm_term=esocial%20s-2206%20jornada&utm_content=555&gclid=teste | escala | google |
| https://zamboncontabilidade.com.br/troca-de-contador-erechim?utm_source=google&utm_medium=cpc&utm_campaign=zb_b_jornada&utm_term=prazo%20esocial%2015%20de%20janeiro&utm_content=666&gclid=teste | escala | google |
| https://zamboncontabilidade.com.br/troca-de-contador-erechim?gclid=teste | default | google |
| https://zamboncontabilidade.com.br/troca-de-contador-erechim?utm_source=instagram&utm_medium=paid_social&utm_campaign=zb-meta-leads-lp&utm_term=cj1-raio-escritorio&utm_content=m1-trocar-balcao&fbclid=teste | trocar | meta |
| https://zamboncontabilidade.com.br/troca-de-contador-erechim?utm_source=instagram&utm_medium=paid_social&utm_campaign=zb-meta-leads-lp&utm_term=cj1-raio-escritorio&utm_content=m2-erechim-ruaitalia&fbclid=teste | local | meta |
| https://zamboncontabilidade.com.br/troca-de-contador-erechim?utm_source=instagram&utm_medium=paid_social&utm_campaign=zb-meta-leads-lp&utm_term=cj1-raio-escritorio&utm_content=m3-mei-crescimento&fbclid=teste | mei | meta |
| https://zamboncontabilidade.com.br/troca-de-contador-erechim?utm_source=instagram&utm_medium=paid_social&utm_campaign=zb-meta-leads-lp&utm_term=cj1-raio-escritorio&utm_content=m4-escala-novajornada&fbclid=teste | escala | meta |
| https://zamboncontabilidade.com.br/troca-de-contador-erechim?utm_source=instagram&utm_medium=paid_social&utm_campaign=zb-meta-leads-lp&utm_term=cj1-raio-escritorio&utm_content=m5-folha-esocial&fbclid=teste | folha | meta |
| https://zamboncontabilidade.com.br/troca-de-contador-erechim?utm_source=instagram&utm_medium=paid_social&utm_campaign=zb-meta-leads-lp&utm_term=cj1-raio-escritorio&utm_content=m6-regime-simples&fbclid=teste | regime | meta |
| https://zamboncontabilidade.com.br/troca-de-contador-erechim?utm_source=instagram&utm_medium=paid_social&utm_campaign=zb-meta-leads-lp&utm_term=cj1-raio-escritorio&utm_content=m7-insatisfeito-conversa&fbclid=teste | insatisfeito | meta |
| https://zamboncontabilidade.com.br/troca-de-contador-erechim?utm_source=ig&utm_medium=paid_social&utm_campaign=zb-meta-leads-lp&utm_term=cj2-advantage&utm_content=m8-trocar-edison&fbclid=teste | trocar | meta |
| https://zamboncontabilidade.com.br/troca-de-contador-erechim?utm_source=fb&utm_medium=paid_social&utm_campaign=zb-meta-leads-lp&utm_term=cj2-advantage&utm_content=m4-escala-novajornada&fbclid=teste | escala | meta |

Erros que o script também detecta: um conjunto da Meta chamado `cj-erechim-25a65` faria o conceito 1 continuar em
`trocar`, mas um anúncio sem palavra-gatilho cairia em `local`. Uma campanha do Google chamada `troca-contador-erechim`
faria todos os grupos abrirem `trocar`, inclusive o grupo Local.

### Validação

Os limites deste documento foram conferidos com o script `check_lengths.mjs` (cópia de trabalho em
`/tmp/claude-0/s/454469171080/scratchpad/wf5/docs/check_lengths.mjs`, fora do projeto):

```bash
node check_lengths.mjs docs/campanhas-troca-de-contador.md
```

O script:

- lê todas as tabelas do Markdown;
- para cada coluna com "(máx. N)" no cabeçalho, ou linha com a coluna "Limite", confere que o texto não passa de N
  caracteres (ignorando o marcador ⏱);
- confere que a coluna "Car." mostra a contagem correta;
- transpila `src/lib/campaign.ts` e confere, para cada URL de teste, a variante e a origem esperadas.

Limites usados: título do RSA 30, descrição 90, caminho 15, sitelink 25 (linhas de descrição 35), frase de destaque
25, valor de snippet 25, texto principal da Meta 125 (parte visível), título da Meta 40 e descrição da Meta 30
(recomendação).
