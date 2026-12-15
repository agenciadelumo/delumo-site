import type { MetadataRoute } from "next";
import site from "@/data/site";
import service_data from "@/data/ServiceData";

// Necessário também no build estático (output: "export").
export const dynamic = "force-static";

const pages = ["/", "/quem-somos", "/servicos", "/reforma-tributaria", "/escala-6x1-x-4x2", "/contato"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    ...pages.map((path) => ({
      url: `${site.url}${path === "/" ? "" : path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
    ...service_data.map((item) => ({
      url: `${site.url}/servicos/${item.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
