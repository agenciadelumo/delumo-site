// Caminho base do site (vazio no domínio próprio; "/contabilidade" quando publicado em delumo.com.br).
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Prefixa arquivos da pasta public/ com o caminho base.
export const asset = (path: string) => `${basePath}${path}`;
