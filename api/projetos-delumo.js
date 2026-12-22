// Apresentação dos projetos da Delumo (delumo.com.br/projetosdelumo).
// Este repositório é público: nenhum dado de cliente fica aqui, só no Neon.
// GET é aberto e devolve só os cards liberados; com a chave de edição em "x-chave", devolve tudo.
// PUT com a chave de edição grava uma nova revisão (com histórico).
const { createHash, timingSafeEqual } = require("node:crypto");
const { Pool } = require("pg");

const ID = "projetos-delumo";
const MIN_KEY = 16;
const MAX_BYTES = 400000;
const ETAPAS = ["prospeccao", "proposta", "aprovado", "producao", "revisao", "entregue", "pausado"];
const origins = new Set(["https://www.delumo.com.br", "https://delumo.com.br"]);
let pool;
let ready;

const databaseUrl = () => process.env.PROJETOS_DATABASE_URL || process.env.CASTELINHO_DATABASE_URL;

function sameKey(given, expected) {
  if (!expected || expected.length < MIN_KEY || typeof given !== "string" || !given) return false;
  const hash = (value) => createHash("sha256").update(value).digest();
  return timingSafeEqual(hash(given), hash(expected));
}

// Sem chave é visitante; chave errada é recusada, para quem edita perceber o engano.
function roleOf(key) {
  if (!key) return "leitura";
  return sameKey(key, process.env.PROJETOS_CHAVE_EDICAO) ? "edicao" : null;
}

function text(value, max, label) {
  if (value === undefined || value === null) return "";
  if (typeof value !== "string") throw Error(`${label}: texto inválido.`);
  const clean = value.replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ").trim();
  if (clean.length > max) throw Error(`${label}: use até ${max} caracteres.`);
  return clean;
}

function date(value, label) {
  if (!value) return "";
  const parsed = new Date(`${value}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(parsed.valueOf()) || parsed.toISOString().slice(0, 10) !== value)
    throw Error(`${label}: data inválida.`);
  return value;
}

function number(value, max, label) {
  if (value === undefined || value === null || value === "") return null;
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > max)
    throw Error(`${label}: número inválido.`);
  return Math.round(value * 100) / 100;
}

function link(value) {
  const clean = text(value, 500, "Link");
  if (!clean) return "";
  let url;
  try {
    url = new URL(clean);
  } catch {
    throw Error("Link: use o endereço completo, com https://.");
  }
  if (!["http:", "https:"].includes(url.protocol)) throw Error("Link: use o endereço completo, com https://.");
  return url.href;
}

function validateProject(item) {
  if (!item || typeof item !== "object" || Array.isArray(item)) throw Error("Projeto inválido.");
  if (typeof item.id !== "string" || !/^[a-zA-Z0-9-]{8,64}$/.test(item.id)) throw Error("Projeto sem identificação.");
  const nome = text(item.nome, 140, "Nome");
  if (!nome) throw Error("Informe o nome do projeto.");
  if (!ETAPAS.includes(item.etapa)) throw Error(`${nome}: etapa inválida.`);
  const entregas = item.entregas ?? [];
  const extras = item.extras ?? [];
  if (!Array.isArray(entregas) || entregas.length > 20) throw Error(`${nome}: use até 20 entregas.`);
  if (!Array.isArray(extras) || extras.length > 12) throw Error(`${nome}: use até 12 campos adicionais.`);
  const inicio = date(item.inicio, "Início");
  const entrega = date(item.entrega, "Entrega");
  if (inicio && entrega && entrega < inicio) throw Error(`${nome}: a entrega está antes do início.`);
  return {
    id: item.id,
    nome,
    cliente: text(item.cliente, 140, "Cliente"),
    etapa: item.etapa,
    tipo: text(item.tipo, 60, "Tipo"),
    resumo: text(item.resumo, 1200, "Resumo"),
    entregas: entregas.map((entry) => text(entry, 240, "Entregas")).filter(Boolean),
    valor: number(item.valor, 1e9, "Valor"),
    pagamento: text(item.pagamento, 300, "Forma de pagamento"),
    inicio,
    entrega,
    prazo: text(item.prazo, 120, "Prazo"),
    responsavel: text(item.responsavel, 120, "Responsável"),
    andamento: number(item.andamento, 100, "Andamento"),
    link: link(item.link),
    extras: extras
      .map((extra) => ({ rotulo: text(extra?.rotulo, 60, "Campo adicional"), valor: text(extra?.valor, 400, "Campo adicional") }))
      .filter((extra) => extra.rotulo && extra.valor),
    notas: text(item.notas, 3000, "Anotações internas"),
    visivel: item.visivel === true,
    mostrarValor: item.mostrarValor === true,
  };
}

function validate(projetos) {
  if (!Array.isArray(projetos) || projetos.length > 200) throw Error("Lista de projetos inválida.");
  const clean = projetos.map(validateProject);
  if (new Set(clean.map((item) => item.id)).size !== clean.length) throw Error("Há projetos repetidos.");
  return clean;
}

// O que o visitante recebe: nada oculto, nenhuma anotação interna, valor só quando liberado.
function publicView(projetos) {
  return projetos
    .filter((item) => item.visivel)
    .map(({ notas, visivel, mostrarValor, valor, pagamento, ...rest }) =>
      mostrarValor ? { ...rest, valor, pagamento } : rest,
    );
}

async function db() {
  pool ||= new Pool({
    connectionString: databaseUrl(),
    max: 2,
    connectionTimeoutMillis: 8000,
    idleTimeoutMillis: 10000,
  });
  ready ||= (async () => {
    await pool.query(
      `CREATE TABLE IF NOT EXISTS delumo_projetos (
        id text PRIMARY KEY,
        revision integer NOT NULL,
        data jsonb NOT NULL,
        updated_at timestamptz NOT NULL DEFAULT now()
      )`,
    );
    await pool.query(
      `CREATE TABLE IF NOT EXISTS delumo_projetos_historico (
        id text NOT NULL,
        revision integer NOT NULL,
        data jsonb NOT NULL,
        created_at timestamptz NOT NULL DEFAULT now(),
        PRIMARY KEY (id, revision)
      )`,
    );
  })().catch((error) => {
    ready = undefined;
    throw error;
  });
  await ready;
  return pool;
}

function allowedOrigin(origin) {
  if (origins.has(origin)) return true;
  // Só na máquina local, fora da Vercel.
  return !process.env.VERCEL && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin || "");
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, private");
  res.setHeader("X-Content-Type-Options", "nosniff");
  const reply = (status, body) => res.status(status).json(body);

  if (!["GET", "PUT"].includes(req.method)) {
    res.setHeader("Allow", "GET, PUT");
    return reply(405, { error: "Método não permitido." });
  }
  const role = roleOf(req.headers["x-chave"]);
  if (!role) return reply(401, { error: "Chave de edição inválida." });

  let projetos;
  if (req.method === "PUT") {
    if (!allowedOrigin(req.headers.origin)) return reply(403, { error: "Origem não permitida." });
    if (role !== "edicao") return reply(403, { error: "Entre com a chave de edição para alterar os projetos." });
    if (JSON.stringify(req.body || {}).length > MAX_BYTES) return reply(413, { error: "Há informação demais para salvar." });
    if (!Number.isSafeInteger(req.body?.revision) || req.body.revision < 0) return reply(400, { error: "Revisão inválida." });
    try {
      projetos = validate(req.body.projetos);
    } catch (error) {
      return reply(400, { error: error.message });
    }
  }
  if (!databaseUrl() && !pool) return reply(503, { error: "O banco de dados ainda não foi conectado." });

  try {
    const client = await db();
    if (req.method === "GET") {
      const { rows } = await client.query("SELECT revision, data, updated_at FROM delumo_projetos WHERE id = $1", [ID]);
      const saved = rows[0]?.data?.projetos || [];
      return reply(200, {
        papel: role,
        revision: rows[0]?.revision || 0,
        atualizadoEm: rows[0]?.updated_at || null,
        projetos: role === "edicao" ? saved : publicView(saved),
      });
    }
    // Uma instrução só: grava e guarda o histórico apenas se a revisão ainda for a que a pessoa abriu.
    const { rows } = await client.query(
      `WITH salvo AS (
        INSERT INTO delumo_projetos AS atual (id, revision, data) VALUES ($1, $2::int + 1, $3::jsonb)
        ON CONFLICT (id) DO UPDATE SET revision = EXCLUDED.revision, data = EXCLUDED.data, updated_at = now()
        WHERE atual.revision = $2::int
        RETURNING id, revision, data, updated_at
      ), historico AS (
        INSERT INTO delumo_projetos_historico (id, revision, data) SELECT id, revision, data FROM salvo
      )
      SELECT revision, updated_at FROM salvo`,
      [ID, req.body.revision, JSON.stringify({ projetos })],
    );
    if (!rows.length)
      return reply(409, { error: "Outra pessoa salvou uma versão mais nova. Recarregue a página e refaça esta alteração." });
    return reply(200, { revision: rows[0].revision, atualizadoEm: rows[0].updated_at, projetos });
  } catch {
    // Nunca devolver erros do banco nem os dados enviados.
    return reply(503, { error: "Não foi possível acessar o banco agora. Tente novamente em instantes." });
  }
};

module.exports.validate = validate;
module.exports.publicView = publicView;
// Usado só pelos testes, com um banco em memória.
module.exports.usePool = (testPool) => {
  pool = testPool;
  ready = undefined;
};
