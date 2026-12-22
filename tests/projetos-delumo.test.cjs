const test = require("node:test");
const assert = require("node:assert/strict");
const handler = require("../api/projetos-delumo.js");

const EDICAO = "chave-de-edicao-teste-1";
process.env.PROJETOS_CHAVE_EDICAO = EDICAO;

const projeto = (extra = {}) => ({
  id: "projeto-0001",
  nome: "Projeto fictício",
  cliente: "Cliente fictício",
  etapa: "producao",
  valor: 1234.5,
  pagamento: "À vista",
  notas: "anotação interna",
  visivel: true,
  mostrarValor: false,
  ...extra,
});

function call(req) {
  return new Promise((resolve) => {
    const res = {
      headers: {},
      setHeader(k, v) { this.headers[k] = v; },
      status(code) { this.code = code; return this; },
      json(body) { resolve({ code: this.code, body }); },
    };
    handler({ query: {}, headers: {}, ...req }, res);
  });
}

// Imita só o que a API usa: leitura e gravação condicionada à revisão.
function memoryPool() {
  let row = null;
  return {
    async query(sql, params) {
      if (/^CREATE/.test(sql)) return { rows: [] };
      if (/^SELECT/.test(sql)) return { rows: row ? [row] : [] };
      const [, revision, data] = params;
      if (row && row.revision !== revision) return { rows: [] };
      row = { revision: revision + 1, data: JSON.parse(data), updated_at: new Date() };
      return { rows: [row] };
    },
  };
}

const put = (body, chave = EDICAO, origin = "https://www.delumo.com.br") =>
  call({ method: "PUT", headers: { "x-chave": chave, origin }, body });

test("leitura é aberta; chave errada ou curta não abre a edição", async () => {
  handler.usePool(memoryPool());
  const visitante = await call({ method: "GET" });
  assert.equal(visitante.code, 200);
  assert.equal(visitante.body.papel, "leitura");
  assert.equal((await call({ method: "GET", headers: { "x-chave": "errada" } })).code, 401);
  process.env.PROJETOS_CHAVE_EDICAO = "curta";
  assert.equal((await call({ method: "GET", headers: { "x-chave": "curta" } })).code, 401);
  delete process.env.PROJETOS_CHAVE_EDICAO;
  assert.equal((await put({ revision: 0, projetos: [] }, "")).code, 403);
  assert.equal((await put({ revision: 0, projetos: [] }, "undefined")).code, 401);
  process.env.PROJETOS_CHAVE_EDICAO = EDICAO;
});

test("só a chave de edição grava, e só a partir do site", async () => {
  handler.usePool(memoryPool());
  const body = { revision: 0, projetos: [projeto()] };
  assert.equal((await put(body, "")).code, 403);
  assert.equal((await put(body, EDICAO, "https://evil.example")).code, 403);
  assert.equal((await put(body)).code, 200);
});

test("visitante não recebe ocultos, anotações nem valor não liberado", async () => {
  handler.usePool(memoryPool());
  await put({
    revision: 0,
    projetos: [
      projeto(),
      projeto({ id: "projeto-0002", mostrarValor: true }),
      projeto({ id: "projeto-0003", nome: "Oculto", visivel: false }),
    ],
  });
  const { body } = await call({ method: "GET" });
  assert.equal(body.papel, "leitura");
  assert.deepEqual(body.projetos.map((item) => item.id), ["projeto-0001", "projeto-0002"]);
  assert.equal("valor" in body.projetos[0], false);
  assert.equal("pagamento" in body.projetos[0], false);
  assert.equal(body.projetos[1].valor, 1234.5);
  assert.doesNotMatch(JSON.stringify(body), /anotação interna|Oculto|mostrarValor/);
  const editor = await call({ method: "GET", headers: { "x-chave": EDICAO } });
  assert.equal(editor.body.projetos.length, 3);
});

test("recusa gravação sobre versão mais nova", async () => {
  handler.usePool(memoryPool());
  assert.equal((await put({ revision: 0, projetos: [projeto()] })).code, 200);
  assert.equal((await put({ revision: 0, projetos: [] })).code, 409);
  assert.equal((await put({ revision: 1, projetos: [projeto({ nome: "Novo" })] })).body.revision, 2);
});

test("valida os campos", () => {
  const bad = (extra, pattern) => assert.throws(() => handler.validate([projeto(extra)]), pattern);
  bad({ nome: " " }, /nome/);
  bad({ etapa: "x" }, /etapa/);
  bad({ valor: -1 }, /Valor/);
  bad({ inicio: "2026-02-30" }, /data inválida/);
  bad({ inicio: "2026-03-02", entrega: "2026-03-01" }, /antes do início/);
  bad({ link: "javascript:alert(1)" }, /Link/);
  assert.throws(() => handler.validate([projeto(), projeto()]), /repetidos/);
});
