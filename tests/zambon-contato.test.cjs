const test = require("node:test");
const assert = require("node:assert/strict");
const handler = require("../api/zambon-contato.js");

const valid = {
  nome: "Maria da Silva",
  email: "maria@example.com",
  telefone: "(54) 99999-8888",
  servico: "Deixar de Ser MEI",
  mensagem: "Quero sair do MEI no próximo ano.",
};

function call(req) {
  return new Promise((resolve) => {
    const res = {
      headers: {},
      setHeader(k, v) { this.headers[k] = v; },
      status(code) { this.code = code; return this; },
      json(body) { resolve({ code: this.code, body }); },
      send(body) { resolve({ code: this.code, body }); },
    };
    handler({ query: {}, headers: {}, ...req }, res);
  });
}

test("zambon: valida e normaliza uma mensagem completa", () => {
  const c = handler.validate({ ...valid, email: " Maria@Example.com " });
  assert.equal(c.email, "maria@example.com");
  assert.equal(c.servico, "Deixar de Ser MEI");
  assert.equal(handler.validate({ ...valid, servico: "Folha de Pagamento" }).servico, "Folha de Pagamento");
});

test("zambon: recusa dados incompletos ou serviço desconhecido", () => {
  assert.throws(() => handler.validate({ ...valid, nome: "A" }), /nome/);
  assert.throws(() => handler.validate({ ...valid, email: "x@" }), /e-mail/);
  assert.throws(() => handler.validate({ ...valid, telefone: "123" }), /telefone/);
  assert.throws(() => handler.validate({ ...valid, servico: "Outra coisa" }), /serviço/);
  assert.throws(() => handler.validate({ ...valid, mensagem: "oi" }), /mensagem/);
});

test("zambon: aceita delumo.com.br e a própria origem (URLs de teste), recusa outras", () => {
  assert.ok(handler.allowedOrigin("https://www.delumo.com.br"));
  assert.ok(handler.allowedOrigin("https://delumo.com.br", "outro.host"));
  const preview = "delumo-site-git-contabilidade-delumo.vercel.app";
  assert.ok(handler.allowedOrigin(`https://${preview}`, preview));
  assert.ok(!handler.allowedOrigin(`https://${preview}`, "delumo.com.br"));
  assert.ok(!handler.allowedOrigin("https://delumo-site-pwn-delumo.vercel.app", preview));
  assert.ok(!handler.allowedOrigin("http://www.delumo.com.br"));
  assert.ok(!handler.allowedOrigin("https://evil.example", "www.delumo.com.br"));
  assert.ok(!handler.allowedOrigin(undefined, "www.delumo.com.br"));
});

test("zambon: bloqueia origem externa, listagem sem chave e métodos não suportados", async () => {
  const post = await call({ method: "POST", headers: { origin: "https://evil.example" }, body: valid });
  assert.equal(post.code, 403);
  assert.equal((await call({ method: "GET" })).code, 401);
  assert.equal((await call({ method: "PUT" })).code, 405);
});

test("zambon: honeypot responde sucesso sem gravar e sem banco informa indisponibilidade", async () => {
  const saved = { ...process.env };
  delete process.env.ZAMBON_DATABASE_URL; delete process.env.DATABASE_URL; delete process.env.CASTELINHO_DATABASE_URL;
  try {
    const origin = "https://www.delumo.com.br";
    const bot = await call({ method: "POST", headers: { origin }, body: { ...valid, hp_zx91: "spam.com" } });
    assert.equal(bot.code, 201);
    const off = await call({ method: "POST", headers: { origin }, body: valid });
    assert.equal(off.code, 503);
    const status = await call({ method: "GET", query: { action: "status" } });
    assert.deepEqual(status.body, { configured: false });
  } finally {
    Object.assign(process.env, saved);
  }
});

test("zambon: chave de admin incorreta é recusada", async () => {
  const saved = process.env.ZAMBON_ADMIN_KEY;
  process.env.ZAMBON_ADMIN_KEY = "chave-de-teste-com-32-caracteres!";
  try {
    const wrong = await call({ method: "GET", headers: { "x-admin-key": "errada" } });
    assert.equal(wrong.code, 401);
  } finally {
    if (saved === undefined) delete process.env.ZAMBON_ADMIN_KEY; else process.env.ZAMBON_ADMIN_KEY = saved;
  }
});

test("zambon: POST da própria origem de teste passa pela checagem de origem", async () => {
  const saved = { ...process.env };
  delete process.env.ZAMBON_DATABASE_URL; delete process.env.DATABASE_URL; delete process.env.CASTELINHO_DATABASE_URL;
  try {
    const host = "delumo-site-abc123-delumo.vercel.app";
    const r = await call({ method: "POST", headers: { origin: `https://${host}`, "x-forwarded-host": host }, body: valid });
    assert.equal(r.code, 503); // passou da origem; parou só por falta de banco
  } finally {
    Object.assign(process.env, saved);
  }
});

test("zambon: origem da landing page guarda até 400 caracteres, sem quebras de linha", () => {
  const origem = "lp-troca|src=google|med=cpc|camp=troca-erechim|term=trocar de contador erechim|click=gclid|ft=google";
  assert.equal(handler.validate({ ...valid, origem }).origem, origem);
  const longa = "x".repeat(150) + "\n" + "y".repeat(400);
  const c = handler.validate({ ...valid, origem: longa });
  assert.equal(c.origem.length, 400);
  assert.ok(c.origem.startsWith("x".repeat(150) + " y"));
  assert.equal(handler.validate(valid).origem, "");
});
