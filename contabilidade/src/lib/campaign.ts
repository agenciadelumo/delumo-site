// Atribuição de campanhas (Google Ads, Meta/Instagram) e personalização da landing page.
// Somente funções puras e acesso protegido ao armazenamento do navegador (sem dependências).
//
// Regras:
// - Os valores dos parâmetros NUNCA são exibidos na página. Eles só escolhem uma variante de uma lista
//   fechada (whitelist) e entram, resumidos e limpos, no campo "origem" do formulário.
// - IDs de clique (gclid, gbraid, wbraid, fbclid) não são guardados por inteiro: só o tipo do clique.
// - Primeiro e último contato ficam no localStorage por 90 dias; o contato da sessão, no sessionStorage.

export const CAMPAIGN_KEYS = [
   "utm_source",
   "utm_medium",
   "utm_campaign",
   "utm_term",
   "utm_content",
   "kw",
] as const;
export const CLICK_ID_KEYS = ["gclid", "gbraid", "wbraid", "fbclid"] as const;

export type ClickType = (typeof CLICK_ID_KEYS)[number] | "none";

export interface Touch {
   src: string;
   med: string;
   camp: string;
   term: string;
   content: string;
   click: ClickType;
   ts: number;
}

export interface Attribution {
   current: Touch | null; // contato desta sessão (URL atual ou sessionStorage)
   first: Touch | null;
   last: Touch | null;
}

const STORAGE_KEY = "zb_attr";
const SESSION_KEY = "zb_attr_session";
const MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;

// Remove caracteres de controle e o separador "|", normaliza espaços e limita o tamanho.
export const sanitizeParam = (value: string | null | undefined, max = 80) =>
   String(value ?? "")
      .replace(/\+/g, " ")
      .replace(/[\u0000-\u001f\u007f|]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase()
      .slice(0, max);

// Lê os parâmetros de campanha de uma query string. Retorna null se não houver nenhum.
export const parseTouch = (search: string | URLSearchParams, now = Date.now()): Touch | null => {
   const params = typeof search === "string" ? new URLSearchParams(search) : search;
   const get = (key: string, max?: number) => sanitizeParam(params.get(key), max);
   const click = (CLICK_ID_KEYS.find((key) => params.get(key)) ?? "none") as ClickType;
   const term = get("utm_term") || get("kw");
   const touch: Touch = {
      src: get("utm_source", 40),
      med: get("utm_medium", 40),
      camp: get("utm_campaign", 80),
      term,
      content: get("utm_content", 60),
      click,
      ts: now,
   };
   // Clique pago sem UTM (auto-tagging): infere a origem só pelo tipo do clique.
   if (!touch.src && click !== "none") {
      touch.src = click === "fbclid" ? "meta" : "google";
      touch.med = touch.med || (click === "fbclid" ? "paid_social" : "cpc");
   }
   const hasAny = touch.src || touch.med || touch.camp || touch.term || touch.content || click !== "none";
   return hasAny ? touch : null;
};

// ---------- origem da visita (para textos e mensagens) ----------

export type SourceKind = "meta" | "google" | "other" | "direct";

const META_SOURCES = ["instagram", "ig", "facebook", "fb", "meta", "messenger", "msg", "audience_network", "an"]; // msg = {{site_source_name}} do Messenger

export const sourceKind = (touch: Touch | null): SourceKind => {
   if (!touch) return "direct";
   if (touch.click === "fbclid" || META_SOURCES.includes(touch.src)) return "meta";
   if (["gclid", "gbraid", "wbraid"].includes(touch.click) || touch.src === "google" || touch.src === "adwords") return "google";
   return touch.src ? "other" : "direct";
};

// Rótulo fixo (nunca o texto do parâmetro) para a mensagem de WhatsApp.
export const sourceLabel = (touch: Touch | null): string | null => {
   if (!touch) return null;
   const paid = ["cpc", "ppc", "paid", "paid_social", "paidsocial", "ads", "social_paid"].includes(touch.med) || touch.click !== "none";
   if (touch.src === "instagram" || touch.src === "ig") return paid ? "pelo anúncio do Instagram" : "pelo Instagram";
   if (touch.src === "facebook" || touch.src === "fb") return paid ? "pelo anúncio do Facebook" : "pelo Facebook";
   if (sourceKind(touch) === "meta") return "pelo anúncio do Instagram/Facebook";
   if (sourceKind(touch) === "google") return paid ? "pelo anúncio do Google" : "pelo Google";
   return null;
};

// ---------- variantes de texto (whitelist) ----------

export type VariantKey = "default" | "local" | "trocar" | "insatisfeito" | "mei" | "regime" | "escala" | "folha";

// Ordem de prioridade: o primeiro grupo que casar com o termo define a variante.
const VARIANT_RULES: { key: VariantKey; tokens: string[] }[] = [
   { key: "escala", tokens: ["6x1", "6 x 1", "escala", "jornada", "42 horas", "40 horas", "5x2", "4x2", "s-2206", "folga"] },
   { key: "folha", tokens: ["folha", "departamento pessoal", "dp ", "esocial", "funcionario", "funcionário", "empregado"] },
   { key: "insatisfeito", tokens: ["insatisfeit", "nao responde", "não responde", "demora", "problema", "errou", "atrasad", "multa", "pendenc", "pendênc"] },
   { key: "mei", tokens: ["mei", "microempreendedor", "desenquadr"] },
   { key: "regime", tokens: ["simples", "regime", "presumido", "lucro real", "imposto alto", "pagar menos"] },
   { key: "trocar", tokens: ["trocar", "troca", "mudar", "mudança", "mudanca", "novo contador", "transferir", "transferência"] },
   { key: "local", tokens: ["erechim", "alto uruguai", "perto", "regiao", "região", "rs"] },
];

export const resolveVariant = (touch: Touch | null): VariantKey => {
   if (!touch) return "default";
   const haystack = ` ${touch.term} ${touch.camp} ${touch.content} `.replace(/[-_+]/g, " ");
   for (const rule of VARIANT_RULES) {
      if (rule.tokens.some((token) => (token === "rs" || token === "mei" ? new RegExp(`\\b${token}\\b`).test(haystack) : haystack.includes(token)))) {
         return rule.key;
      }
   }
   return "default";
};

// ---------- campo "origem" do formulário ----------

export const ORIGEM_MAX = 400; // igual ao limite da API em delumo-site/api/zambon-contato.js

export const buildOrigem = (attr: Attribution, variant: VariantKey, page = "lp-troca"): string => {
   const t = attr.current ?? attr.last;
   const parts = [
      page,
      `src=${t?.src || "direto"}`,
      `med=${t?.med || "-"}`,
      `camp=${t?.camp || "-"}`,
      `term=${t?.term || "-"}`,
   ];
   if (t?.content) parts.push(`cnt=${t.content}`);
   parts.push(`click=${t?.click ?? "none"}`);
   // ses=ret: visita sem parâmetros; os campos acima repetem o último toque salvo (não é um clique novo no anúncio).
   parts.push(`ses=${!attr.current && attr.last ? "ret" : "new"}`);
   parts.push(`ft=${attr.first ? [attr.first.src || "direto", attr.first.med, attr.first.camp].filter(Boolean).join("/") : "direto"}`);
   parts.push(`v=${variant}`);
   return parts.join("|").slice(0, ORIGEM_MAX);
};

// ---------- armazenamento (localStorage + sessionStorage) ----------

const safeRead = (storage: Storage | undefined, key: string): unknown => {
   try {
      const raw = storage?.getItem(key);
      return raw ? JSON.parse(raw) : null;
   } catch {
      return null;
   }
};

const safeWrite = (storage: Storage | undefined, key: string, value: unknown) => {
   try {
      storage?.setItem(key, JSON.stringify(value));
   } catch {
      // armazenamento indisponível (modo privado, cota): segue sem persistir
   }
};

const isTouch = (value: unknown): value is Touch =>
   Boolean(value) && typeof value === "object" && typeof (value as Touch).ts === "number" && typeof (value as Touch).src === "string";

const fresh = (touch: unknown, now: number): Touch | null => (isTouch(touch) && now - touch.ts < MAX_AGE_MS ? touch : null);

// Registra a visita atual e devolve a atribuição consolidada. Só roda no navegador.
export const recordVisit = (search: string, now = Date.now()): Attribution => {
   if (typeof window === "undefined") return { current: null, first: null, last: null };
   const local = (() => {
      try {
         return window.localStorage;
      } catch {
         return undefined;
      }
   })();
   const session = (() => {
      try {
         return window.sessionStorage;
      } catch {
         return undefined;
      }
   })();

   const stored = (safeRead(local, STORAGE_KEY) ?? {}) as { first?: unknown; last?: unknown };
   let first = fresh(stored.first, now);
   let last = fresh(stored.last, now);
   const fromUrl = parseTouch(search, now);
   let current = fromUrl ?? (isTouch(safeRead(session, SESSION_KEY)) ? (safeRead(session, SESSION_KEY) as Touch) : null);

   if (fromUrl) {
      first = first ?? fromUrl;
      last = fromUrl;
      safeWrite(session, SESSION_KEY, fromUrl);
      safeWrite(local, STORAGE_KEY, { first, last });
   } else if (first || last) {
      // regrava só para descartar registros vencidos
      safeWrite(local, STORAGE_KEY, { first, last });
   }
   if (current && !isTouch(current)) current = null;
   return { current, first, last };
};
