import type { MetadataRoute } from "next";
import site from "@/data/site";
import service_data from "@/data/ServiceData";
import { lp_path, lp_updated } from "@/data/LandingTrocaData";
import { escala_updated } from "@/data/EscalaData";
import { privacy_updated } from "@/data/PrivacyData";

// Necessário também no build estático (output: "export").
export const dynamic = "force-static";

// Data fixa da última revisão do conteúdo (não muda a cada build). Atualize quando o texto mudar.
const SITE_UPDATED = "2026-12-17";

type Entry = { path: string; updated: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" };

const pages: Entry[] = [
  { path: "/", updated: SITE_UPDATED, priority: 1, changeFrequency: "monthly" },
  { path: lp_path, updated: lp_updated.iso, priority: 0.9, changeFrequency: "monthly" },
  // Página de referência da nova jornada: muda junto com a regulamentação (STF, MTE, eSocial).
  { path: "/escala-6x1-x-4x2", updated: escala_updated.iso, priority: 0.9, changeFrequency: "weekly" },
  { path: "/servicos", updated: SITE_UPDATED, priority: 0.8, changeFrequency: "monthly" },
  { path: "/reforma-tributaria", updated: SITE_UPDATED, priority: 0.8, changeFrequency: "monthly" },
  { path: "/quem-somos", updated: SITE_UPDATED, priority: 0.7, changeFrequency: "yearly" },
  { path: "/contato", updated: SITE_UPDATED, priority: 0.7, changeFrequency: "yearly" },
  { path: "/politica-de-privacidade", updated: privacy_updated.iso, priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((page) => ({
      url: `${site.url}${page.path === "/" ? "" : page.path}`,
      lastModified: new Date(page.updated),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
    ...service_data.map((item) => ({
      url: `${site.url}/servicos/${item.slug}`,
      lastModified: new Date(SITE_UPDATED),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
