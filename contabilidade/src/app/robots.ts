import type { MetadataRoute } from "next";
import site from "@/data/site";

// Necessário também no build estático (output: "export").
export const dynamic = "force-static";

// NEXT_PUBLIC_NOINDEX=1 em ambientes de teste: bloqueia a indexação (mesma regra do layout).
export default function robots(): MetadataRoute.Robots {
  if (process.env.NEXT_PUBLIC_NOINDEX === "1") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
