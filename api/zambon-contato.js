// Formulário de contato do site da Zambon Contabilidade (delumo.com.br/contabilidade, versão de teste).
// POST público grava a mensagem no Neon (ZAMBON_DATABASE_URL, ou DATABASE_URL, ou CASTELINHO_DATABASE_URL).
// GET com cabeçalho "x-admin-key" igual a ZAMBON_ADMIN_KEY exporta as mensagens (JSON ou ?format=csv).
const crypto = require("node:crypto");
const { Pool } = require("pg");
let pool;
let ready;

const connectionString = () =>
  process.env.ZAMBON_DATABASE_URL || process.env.DATABASE_URL || process.env.CASTELINHO_DATABASE_URL;

// Aceita delumo.com.br e o próprio domínio que serviu a página (mesma origem), o que cobre
// os endereços de teste da Vercel sem curingas. Navegadores não permitem forjar o Origin.
const allowedOrigin = (origin, host) => {
  try {
    const o = new URL(String(origin));
    if (o.protocol !== "https:") return false;
    return o.host === "www.delumo.com.br" || o.host === "delumo.com.br" || (Boolean(host) && o.host === host);
  } catch {
    return false;
  }
};

const safeEqual = (a, b) => {
  const hash = (v) => crypto.createHash("sha256").update(String(v ?? "")).digest();
  return crypto.timingSafeEqual(hash(a), hash(b));
};

const servicos = new Set([
  "Contabilidade Completa",
  "Análise de Riscos",
  "Planejamento Previdenciário",
  "Declaração de Imposto de Renda",
  "Consultoria Especializada",
  "Gestão Fiscal e Tributária",
  "Troca de Contador",
  "Abertura de Empresas",
  "Deixar de Ser MEI",
  "Folha de Pagamento",
  "Outro",
]);

const clean = (value, max) =>
  String(value ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

const ORIGEM_MAX = 400;

function validate(body) {
  if (!body || typeof body !== "object") throw Error("Dados inválidos.");
  const nome = clean(body.nome, 120);
  const email = clean(body.email, 160).toLowerCase();
  const telefone = clean(body.telefone, 30).replace(/[^\d+()\-\s]/g, "");
  const servico = clean(body.servico, 120);
  const mensagem = String(body.mensagem ?? "").replace(/\u0000/g, "").trim().slice(0, 5000);
  if (nome.length < 2) throw Error("Informe seu nome.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw Error("Informe um e-mail válido.");
  const digits = telefone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) throw Error("Informe um telefone ou WhatsApp válido, com DDD.");
  if (!servicos.has(servico)) throw Error("Selecione o serviço de interesse.");
  if (mensagem.length < 5) throw Error("Escreva uma mensagem contando como podemos ajudar.");
  // origem: página + resumo da campanha (utm/clique) montado pela landing page; até ORIGEM_MAX caracteres.
  return { nome, email, telefone, servico, mensagem, origem: clean(body.origem, ORIGEM_MAX) };
}

async function db() {
  pool ||= new Pool({
    connectionString: connectionString(),
    max: 2,
    connectionTimeoutMillis: 8000,
    idleTimeoutMillis: 10000,
  });
  ready ||= pool
    .query(
      `CREATE TABLE IF NOT EXISTS zambon_contatos (
        id bigserial PRIMARY KEY,
        nome text NOT NULL,
        email text NOT NULL,
        telefone text NOT NULL,
        servico text NOT NULL,
        mensagem text NOT NULL,
        origem text,
        created_at timestamptz NOT NULL DEFAULT now()
      )`,
    )
    .catch((error) => {
      ready = undefined;
      throw error;
    });
  await ready;
  return pool;
}

const csv = (rows) => {
  const cols = ["created_at", "nome", "email", "telefone", "servico", "mensagem", "origem"];
  const cell = (v) => {
    let text = String(v instanceof Date ? v.toISOString() : v ?? "");
    // Evita que planilhas interpretem o conteúdo como fórmula (=, +, -, @, tab, CR).
    if (/^[=+\-@\t\r]/.test(text)) text = "'" + text;
    return `"${text.replace(/"/g, '""')}"`;
  };
  return "﻿" + [cols.join(";"), ...rows.map((r) => cols.map((c) => cell(r[c])).join(";"))].join("\n");
};

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, private");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Robots-Tag", "noindex");
  const reply = (status, body) => res.status(status).json(body);
  const configured = Boolean(connectionString());

  if (req.method === "GET" && req.query.action === "status") return reply(200, { configured });

  if (req.method === "GET") {
    const key = process.env.ZAMBON_ADMIN_KEY;
    if (!key || key.length < 16 || !safeEqual(req.headers["x-admin-key"], key))
      return reply(401, { error: "Acesso restrito." });
    if (!configured) return reply(503, { error: "Banco não configurado." });
    try {
      const result = await (await db()).query(
        "SELECT nome, email, telefone, servico, mensagem, origem, created_at FROM zambon_contatos ORDER BY created_at DESC LIMIT 5000",
      );
      if (req.query.format === "csv") {
        res.setHeader("Content-Type", "text/csv; charset=utf-8");
        res.setHeader("Content-Disposition", 'attachment; filename="contatos-zambon.csv"');
        return res.status(200).send(csv(result.rows));
      }
      return reply(200, { total: result.rowCount, contatos: result.rows });
    } catch {
      return reply(503, { error: "Não foi possível consultar o banco agora." });
    }
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return reply(405, { error: "Método não permitido." });
  }
  const host = String(req.headers["x-forwarded-host"] || req.headers.host || "").split(",")[0].trim();
  if (!allowedOrigin(req.headers.origin, host)) return reply(403, { error: "Origem não permitida." });
  if (JSON.stringify(req.body || {}).length > 8000) return reply(413, { error: "Mensagem muito grande." });
  // Campo "armadilha" para robôs: responde como sucesso sem gravar.
  if (clean(req.body?.hp_zx91, 200)) return reply(201, { ok: true });
  if (!configured) return reply(503, { error: "No momento não foi possível enviar sua mensagem pelo site." });

  let contato;
  try {
    contato = validate(req.body);
  } catch (error) {
    return reply(400, { error: error.message });
  }
  try {
    const client = await db();
    const recent = await client.query(
      "SELECT 1 FROM zambon_contatos WHERE email = $1 AND mensagem = $2 AND created_at > now() - interval '2 minutes' LIMIT 1",
      [contato.email, contato.mensagem],
    );
    if (!recent.rowCount)
      await client.query(
        "INSERT INTO zambon_contatos (nome, email, telefone, servico, mensagem, origem) VALUES ($1, $2, $3, $4, $5, $6)",
        [contato.nome, contato.email, contato.telefone, contato.servico, contato.mensagem, contato.origem || null],
      );
    return reply(201, { ok: true });
  } catch {
    // Nunca devolver erros do banco nem os dados enviados.
    return reply(503, { error: "Não foi possível enviar agora. Tente novamente em instantes." });
  }
};

module.exports.validate = validate;
module.exports.allowedOrigin = allowedOrigin;
