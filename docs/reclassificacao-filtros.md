# delumo.com.br bloqueado em algumas redes — o que fazer

Diagnóstico de 20/12/2026: o site está tecnicamente saudável. O certificado é válido, os cabeçalhos de segurança estão
configurados, o domínio não aparece em listas de bloqueio (Spamhaus, SURBL, URIBL, Barracuda, SpamCop, SORBS) e o
Google Safe Browsing não acusa nada. Quando o site é bloqueado só em algumas empresas, escolas ou provedores, a causa
quase sempre é o **filtro de conteúdo** da rede. Ele pode ter classificado o domínio numa categoria bloqueada
("Jogos", "Entretenimento") ou como "Não classificado" / "Domínio novo".

A solução é pedir a reclassificação a cada fabricante. É grátis e leva de 1 a 5 dias úteis.

## 1. Descubra qual filtro bloqueou (se der)

A tela de bloqueio quase sempre mostra o nome do filtro (FortiGuard, Cisco Umbrella, Sophos, Zscaler…) e a
categoria. Comece por esse filtro. Se não souber qual é, envie para todos da lista abaixo: os primeiros cinco cobrem
a maior parte das redes corporativas no Brasil.

## 2. Onde pedir a reclassificação

| Filtro | Usado em | Onde pedir |
|---|---|---|
| Fortinet FortiGuard | FortiGate (muito comum em empresas e prefeituras) | https://www.fortiguard.com/webfilter → "Submit a URL for review" |
| Cisco Talos / Umbrella | Cisco, Umbrella/OpenDNS | https://talosintelligence.com/reputation_center → "Support" → "Web Categorization" (login Cisco grátis) |
| Palo Alto Networks | Firewalls Palo Alto | https://urlfiltering.paloaltonetworks.com/ → "Request Change" |
| Zscaler | Zscaler Internet Access | https://sitereview.zscaler.com/ |
| Broadcom / Symantec (Bluecoat) | Proxies Symantec | https://sitereview.bluecoat.com/ |
| Sophos | Sophos Firewall / Endpoint | https://support.sophos.com/support/s/article/KB-000034443 (formulário "Submit a sample / URL categorization") |
| Check Point | Firewalls Check Point | https://usercenter.checkpoint.com/ucapps/urlcat/ |
| Kaspersky | Antivírus e Web Control Kaspersky | https://opentip.kaspersky.com/ (pesquisar o domínio → "Request reanalysis") |
| Trellix (McAfee) | McAfee Web Gateway | https://sitelookup.mcafee.com/ |
| Bitdefender | Antivírus Bitdefender | https://www.bitdefender.com/consumer/support/answer/29358/ (formulário de falso positivo) |
| Cloudflare (1.1.1.1 for Families / Gateway) | Redes que usam o DNS da Cloudflare | https://radar.cloudflare.com/domains/feedback/delumo.com.br |

**Categoria a pedir:** Business (Negócios). Segunda opção: Education (Educação) / Training.
Peça para **delumo.com.br** e **www.delumo.com.br**.

## 3. Texto pronto para colar

> **Em inglês (a maioria dos formulários):**
>
> delumo.com.br is the official website of Delumo (CNPJ 64.535.022/0001-39), a Brazilian company based in Erechim/RS
> that provides corporate training, employee onboarding programs, learning platforms and gamification applied to
> corporate education. The site presents our services, case studies with client companies and contact information.
> It has no gambling, adult content, downloads of executables or online games for entertainment — "gamification"
> refers to learning methodology for companies. Please categorize it as Business (or Education/Training).
> Contact: atendimento@delumo.com.br

> **Em português:**
>
> delumo.com.br é o site oficial da Delumo (CNPJ 64.535.022/0001-39), empresa de Erechim/RS que oferece treinamentos
> corporativos, programas de integração de colaboradores, plataformas de aprendizagem e gamificação aplicada à educação
> corporativa. O site apresenta nossos serviços, cases com empresas clientes e contato. Não há jogos de azar, conteúdo
> adulto, download de executáveis nem jogos de entretenimento — "gamificação" é a metodologia de aprendizagem.
> Pedimos a classificação como Negócios (ou Educação/Treinamento). Contato: atendimento@delumo.com.br

Use **atendimento@delumo.com.br** como e-mail de contato em todos os formulários.

## 4. Assinatura DKIM dos e-mails da HostGator (pendente)

Os e-mails enviados pelas caixas da HostGator (ex.: atendimento@delumo.com.br) saem **sem assinatura DKIM**: não existe
o registro `default._domainkey.delumo.com.br`. Com o DMARC em `p=reject`, isso prejudica a entrega e a reputação do
domínio. Para ativar:

1. Entre no cPanel da HostGator → **E-mail** → **Entregabilidade de e-mail** (Email Deliverability).
2. No domínio delumo.com.br, clique em **Gerenciar** e copie o registro **DKIM**: o nome (`default._domainkey`) e o
   valor (`v=DKIM1; k=rsa; p=...`).
3. Na Vercel: time "delumo" → **Domains** → delumo.com.br → **DNS Records** → adicione um registro **TXT** com nome
   `default._domainkey` e o valor copiado.
4. **Não** troque o SPF pelo que o cPanel sugerir. O atual (`v=spf1 +mx +ip4:50.116.87.75 -all`) já está correto.

Os envios automáticos pelo Resend (`resend._domainkey`) já estão assinados.

## 5. Relatórios do DMARC

Desde 20/12/2026 o DMARC manda relatórios diários para atendimento@delumo.com.br
(`v=DMARC1; p=reject; adkim=s; aspf=s; rua=mailto:atendimento@delumo.com.br`). São arquivos XML enviados pelo Google,
Microsoft e outros. Eles mostram quem está enviando e-mail em nome do domínio. Se incomodarem, crie um filtro na caixa
para arquivá-los.

## O que já foi feito no site (20/12/2026)

- Contato público trocado para atendimento@delumo.com.br: rodapé, contato, privacidade, propostas, security.txt e
  dados estruturados.
- Dados estruturados (schema.org Organization) descrevendo a Delumo como empresa de treinamento e educação
  corporativa, com ponto de contato.
- `security.txt` renovado até 01/12/2027.
- HSTS do site passou para 2 anos. **Sem** `includeSubDomains`/`preload`, porque mail.delumo.com.br não tem HTTPS e
  o webmail deixaria de abrir.
