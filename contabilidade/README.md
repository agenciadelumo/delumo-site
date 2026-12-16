# Site Zambon Contabilidade

Site institucional da **Zambon Contabilidade** (Erechim-RS), feito em Next.js 16 (App Router), React 19 e TypeScript. O visual segue o template "IT Solutions" (home-one): Bootstrap, SCSS do template, Swiper e animações sal.js. Só os textos, as imagens e os dados foram trocados.

## Requisitos

- Node.js 20 ou superior (testado com Node 22)
- npm

## Como rodar

```bash
npm install          # instala as dependências
npm run dev          # ambiente de desenvolvimento em http://localhost:3000
npm run build        # gera a versão de produção (.next/)
npm run start        # serve a versão de produção (depois do build)
npm run lint         # verifica o código com ESLint
npx tsc --noEmit     # checagem de tipos
```

Para usar outra porta: `npx next dev -p 3100` ou `npx next start -p 3100`.

## Páginas (rotas)

| Rota | Arquivo | Conteúdo |
| --- | --- | --- |
| `/` | `src/app/page.tsx` → `src/components/homes/home-one/` | Página inicial |
| `/quem-somos` | `src/app/quem-somos/page.tsx` → `src/components/pages/about/` | Quem Somos |
| `/servicos` | `src/app/servicos/page.tsx` → `src/components/pages/services/service/` | Lista dos 10 serviços |
| `/servicos/[slug]` | `src/app/servicos/[slug]/page.tsx` → `src/components/pages/services/service-details/` | Página de cada serviço, gerada a partir de `ServiceData.ts` |
| `/reforma-tributaria` | `src/app/reforma-tributaria/page.tsx` → `src/components/pages/choose/` | Reforma Tributária |
| `/escala-6x1-x-4x2` | `src/app/escala-6x1-x-4x2/page.tsx` → `src/components/pages/escala/` | Fim da escala 6x1 |
| `/contato` | `src/app/contato/page.tsx` → `src/components/pages/contact/` | Contato, mapa e formulário |

O título, a descrição e o link canônico de cada página ficam no `metadata` do `page.tsx` correspondente. O título e a descrição padrão do site ficam em `src/app/layout.tsx`.

## Onde trocar textos e dados

Quase todo o conteúdo fica em `src/data/`:

| Arquivo | O que contém |
| --- | --- |
| `site.ts` | Dados da empresa: nome, endereço, telefone, WhatsApp, e-mail, horário, link do Portal do Cliente (Onvio), redes sociais e ano de fundação. Alterar aqui atualiza o header, os rodapés, o contato, o botão de WhatsApp e o SEO. Também exporta `whatsappLink(mensagem)`, `yearsOfExperience()` e `hasSocialProfiles` (os blocos de redes sociais só aparecem quando há perfis cadastrados). |
| `ServiceData.ts` | Os 10 serviços: slug (URL), ícone, título, selo, resumo, imagens, textos da página de detalhes, checklist, benefícios, perguntas frequentes, mensagem de WhatsApp e SEO. Para criar um serviço novo, acrescente um item: a rota `/servicos/[slug]` é gerada sozinha (acrescente o mesmo título à lista de serviços de `api/zambon-contato.js` do repositório delumo-site). |
| `ReformaData.ts` | Página da Reforma Tributária: introdução, os 5 tópicos (com âncoras `#slug`), cronograma e perguntas frequentes. Também alimenta a seção "Destaques da Reforma Tributária" da home. |
| `EscalaData.ts` | Página e banner da escala 6x1 x 4x2: introdução, comparação, impactos, "como ajudamos" e perguntas frequentes. |
| `MenuData.ts` | Itens do menu principal e do menu mobile. |
| `TestimonialData.ts` | Depoimentos (só os dois depoimentos reais dos clientes). |
| `CunterData.ts` | Números exibidos nos contadores da home e de Quem Somos (soluções = total de serviços; cidades atendidas vem de `site.citiesServed`). |
| `TeamData.ts` | Cards de profissões liberais ("Profissional liberal? Chegou a hora de virar PJ"). |
| `ProjectData.ts` | Cards da home gerados a partir dos tópicos de `ReformaData.ts`. |

Os textos que não estão em `src/data/` (títulos de seções e chamadas) ficam direto nos componentes de `src/components/` indicados na tabela de rotas.

### Imagens

- Ficam em `src/assets/img/`. As fotos próprias da Zambon estão em `src/assets/img/zambon/`, e os logos em `src/assets/img/logo/` (`logo.svg` escuro e `logo02.svg` branco).
- Para trocar uma imagem, mantenha o nome do arquivo ou altere o `import` no componente ou no arquivo de dados.
- Prefira JPG com até 1600 px de largura.
- Ícones do site: `src/app/icon.png` (favicon) e `src/app/apple-icon.png` (atalho no iPhone), gerados a partir do ícone oficial da marca.

### Estilos

- O SCSS do template está em `src/assets/scss/` e não foi alterado.
- Os ajustes da Zambon ficam em `src/styles/zambon-common.scss`:
  - botão flutuante de WhatsApp;
  - página 404;
  - recuos do rodapé;
  - regra que desativa o `text-transform: capitalize` do template, que deixaria "Abertura De Empresas" em vez de "Abertura de Empresas".
- Os textos devem ser escritos já com a capitalização correta.

## Formulários de contato (variáveis de ambiente)

- Os formulários da home, de Quem Somos e de Contato enviam e-mail por SMTP, pela Server Action `src/app/action/sendContactEmail.tsx` com nodemailer.
- Para configurar, copie `.env.example` para `.env.local` (no desenvolvimento) ou cadastre as variáveis no painel da hospedagem:

| Variável | Descrição |
| --- | --- |
| `SMTP_HOST` | Servidor SMTP (ex.: `smtp.office365.com`, `smtp.hostinger.com`) |
| `SMTP_PORT` | `587` (STARTTLS) ou `465` (SSL) |
| `SMTP_USER` | Conta que envia os e-mails |
| `SMTP_PASS` | Senha da conta ou "senha de app" |
| `CONTACT_TO` | Quem recebe as mensagens. Se ficar vazio, usa o e-mail de `site.ts` |

Sem `SMTP_HOST`, `SMTP_USER` e `SMTP_PASS`, o site continua funcionando. Nesse caso o formulário mostra um aviso que sugere o contato pelo WhatsApp. Há também um campo oculto contra robôs (honeypot).

## Estrutura resumida

```
src/
  app/          rotas (App Router), layout, 404, erro e a Server Action do formulário
  components/   seções das páginas (homes/home-one, pages/*, common, forms)
  data/         textos e dados do site
  layouts/      header, menus, rodapés, Wrapper (animações, WhatsApp, voltar ao topo)
  hooks/        useSticky (header fixo)
  utils/        animation.ts (sal.js)
  styles/       index.scss (entrada) e zambon-common.scss (ajustes)
  assets/       CSS/SCSS do template, fontes e imagens
```

## Pendências para o cliente (TODO)

Itens marcados com `TODO` no código (`grep -rn "TODO" src`):

1. `src/data/site.ts`: informar os perfis oficiais de Facebook, Instagram e LinkedIn. Enquanto estiverem vazios, os ícones de redes sociais ficam ocultos (rodapé, menu lateral e menu mobile).
2. `src/data/TestimonialData.ts`: confirmar a atividade ou empresa de cada depoente, hoje exibida como "Cliente Zambon", e se autorizam o uso de foto.
3. `src/data/CunterData.ts`: dizer se quer exibir números reais, como a quantidade de empresas atendidas.

Outros pontos para confirmar antes de publicar:

4. Link do Portal do Cliente (Onvio) em `site.panelUrl`.
5. SMTP do formulário (veja a seção acima).
6. **Textos legais:**
   - Reforma Tributária (`ReformaData.ts`) e Escala 6x1 (`EscalaData.ts`): conferir com o texto oficial da EC 141/2026, do Decreto 13.173/2026, da Resolução do Senado 61/2026 e da LC 227/2026. Revisar as datas ("a partir de 16 de dezembro de 2026") depois da publicação.
   - Limite de faturamento do MEI: se a nova lei for sancionada, citar o valor vigente no FAQ de "Deixar de Ser MEI".
7. **Processos descritos nos serviços:**
   - atendimento digital para outras cidades;
   - consultoria presencial ou por videochamada;
   - integração com conta bancária e emissor de notas;
   - holding e planejamento sucessório;
   - acompanhamento de malha fina;
   - contato com o contador anterior e termo de entrega na troca de contador.
8. Fotos: as imagens de pessoas e escritórios são de banco de imagens. Se houver fotos próprias da equipe e do escritório, é só substituí-las em `src/assets/img/`.
