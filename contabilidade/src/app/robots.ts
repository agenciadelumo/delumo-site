import type { MetadataRoute } from "next";
import site from "@/data/site";

// Necessário também no build estático (output: "export").
export const dynamic = "force-static";

// Robôs de busca e de assistentes de IA liberados explicitamente (além do "*"), para que o site possa
// aparecer e ser citado no Google (inclusive AI Overviews), Bing/Copilot, ChatGPT, Claude, Perplexity,
// Gemini e Apple. Um robô com grupo próprio ignora o grupo "*": se um dia houver "disallow", repita-o aqui.
// Liberar os robôs de treinamento (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended) é escolha do cliente;
// bloqueá-los não afeta a busca, só o uso do conteúdo para treinar modelos.
const aiAndSearchBots = [
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
];

// NEXT_PUBLIC_NOINDEX=1 em ambientes de teste: bloqueia a indexação (mesma regra do layout).
export default function robots(): MetadataRoute.Robots {
  if (process.env.NEXT_PUBLIC_NOINDEX === "1") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: [
      { userAgent: aiAndSearchBots, allow: "/" },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
