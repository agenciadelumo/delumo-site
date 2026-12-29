import type { NextConfig } from "next";

// Dois modos de build:
//  - padrão (`npm run build`): app Next.js completo; o formulário envia e-mail via server action (SMTP).
//  - estático (`npm run build:static`, ZAMBON_STATIC_EXPORT=1): HTML estático em `out/`, para publicar
//    dentro de outro site (ex.: delumo.com.br/contabilidade). Nesse modo o formulário envia para
//    NEXT_PUBLIC_CONTACT_ENDPOINT e o caminho base vem de NEXT_PUBLIC_BASE_PATH.
const isStatic = process.env.ZAMBON_STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  basePath,
  env: { NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()) }, // ver CurrentYear.tsx
  // Raiz fixa: o projeto pode ficar dentro de outro repositório (ex.: delumo-site/contabilidade).
  turbopack: { root: process.cwd() },
  ...(isStatic && {
    output: "export",
    images: { unoptimized: true },
    turbopack: {
      root: process.cwd(),
      resolveAlias: {
        "@/components/forms/submitContact": "./src/components/forms/submitContact.static.ts",
      },
    },
  }),
};

export default nextConfig;
