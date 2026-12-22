# Site Delumo, delumo.com.br

Site multi-páginas da Delumo: treinamentos empresariais gamificados e imersivos.

## Estrutura

```
delumo-site/
├── index.html                 (home)
├── sobre.html                 (história + método em 5 etapas + parceria)
├── contato.html               (formulário + FAQ)
├── 404.html                   (página de erro personalizada)
├── sitemap.xml / robots.txt   (SEO)
├── servicos/  play.html · 360.html · avatar.html
├── cases/     conquistahnk.html · metatrade.html · incerti.html · esblight.html
├── blog/      index.html + 3 artigos
└── assets/    css/ · js/ · img/ (fotos com rostos desfocados, logotipos, favicon)
```

## Publicar (GitHub → Vercel → domínio)

1. **GitHub**: New repository → arraste TODOS os arquivos e pastas → Commit.
2. **Vercel**: Add New Project → Import → framework "Other" → Deploy.
3. **Domínio**: Vercel → Settings → Domains → `delumo.com.br` e `www.delumo.com.br`.
   No registro.br → Editar zona DNS: registro **A** @ = `76.76.21.21` e **CNAME** www = `cname.vercel-dns.com`
   (confirme os valores exatos exibidos pela Vercel). HTTPS é automático.

## ⚠️ Antes de publicar, 3 ajustes seus

1. **WhatsApp**: configurado para `+5554981302517` e exibido como `(54) 98130-2517` em todas as páginas.
2. **Formulário de contato**: usa o FormSubmit (grátis) com envio para `atendimento@delumo.com.br`. No primeiro envio, o serviço manda um e-mail de ativação para liberar o formulário.
3. **Depoimentos (home)**: os 3 cards estão com texto entre [colchetes].
   Peça as frases aos clientes e substitua no index.html.

## Recursos implementados

Páginas por case e por linha de serviço · Sobre com método em 5 etapas
(diagnóstico → roteiro → produção → lançamento → medição) · parceria
Realizações Humanas · blog com 3 artigos · FAQ · formulário funcional ·
depoimentos · contadores animados · seção "para quem é" · WhatsApp flutuante ·
animações ao rolar · menu mobile · header inteligente · 404 · favicon,
sitemap, robots e schema.org.

Vídeo do MetaTrade: player oficial do YouTube, autoplay mudo + botão de som.
Fotos com pessoas: rostos desfocados automaticamente.

## Zambon Contabilidade (`/contabilidade`)

Projeto Next.js próprio na pasta `contabilidade/` (site da Zambon Contabilidade, versão de teste).
No build (`pnpm run build`), `scripts/build-contabilidade.mjs` gera o export estático com caminho base
`/contabilidade` e copia para `dist/contabilidade`. A rota não é indexada (`X-Robots-Tag` no `vercel.json`
e `noindex` nas páginas).

- Formulário de contato: `api/zambon-contato.js` grava as mensagens na tabela `zambon_contatos` do Neon
  (`ZAMBON_DATABASE_URL`, ou `DATABASE_URL`, ou `CASTELINHO_DATABASE_URL`).
- Exportar mensagens: `GET /api/zambon-contato?format=csv` com o cabeçalho `x-admin-key` igual a `ZAMBON_ADMIN_KEY`.
- Para rodar só o site da Zambon: `cd contabilidade && npm install && npm run dev`.

## Projetos em desenvolvimento (`/projetosdelumo`)

Apresentação dos projetos da Delumo, com um card editável por projeto. **Este repositório é público: nunca coloque dados de
clientes no código.** A página é publicada vazia e os dados ficam só no Neon (`delumo_projetos`, com histórico por revisão).

- Banco: `PROJETOS_DATABASE_URL` ou, na falta dela, `CASTELINHO_DATABASE_URL`. As tabelas são criadas no primeiro acesso.
- A página é aberta: qualquer visitante vê os cards marcados para aparecer. Cards ocultos, anotações internas e valores não
  liberados nunca saem da API sem a chave de edição.
- `PROJETOS_CHAVE_EDICAO` (16 caracteres ou mais): libera adicionar, editar, apagar e importar, pelo botão **Editar**.
